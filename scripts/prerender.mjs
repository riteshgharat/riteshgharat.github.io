/**
 * Static prerender step.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server):
 *  1. renders every route from `dist-ssr/entry-server.js` to HTML
 *  2. injects per-route <head> tags produced by src/lib/seo.ts
 *  3. writes dist/<route>/index.html so deep links work on GitHub Pages
 *  4. emits sitemap.xml, robots.txt and rss.xml
 */
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const entryPath = path.join(root, "dist-ssr", "entry-server.js");

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

function outputPathFor(routePath) {
  const segments = routePath.replace(/^\/+|\/+$/g, "");
  return segments
    ? path.join(distDir, ...segments.split("/"), "index.html")
    : path.join(distDir, "index.html");
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  const template = await fs.readFile(templatePath, "utf8");

  if (!template.includes("<!--seo-->")) {
    throw new Error(
      "index.html is missing the <!--seo--> placeholder used for prerendering.",
    );
  }

  const mod = await import(pathToFileURL(entryPath).href);
  const { render, getRoutes, getPosts, SITE } = mod;
  const routes = getRoutes();

  console.log(`[prerender] ${routes.length} routes → ${SITE.url}`);

  for (const route of routes) {
    const { html, head } = render(route.path);
    const page = template
      .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
      .replace("<!--seo-->", () => head)
      .replace(/<div id="root">\s*<\/div>/, () => `<div id="root">${html}</div>`);

    const outFile = outputPathFor(route.path);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, page, "utf8");
    console.log(`  ✓ ${route.path}`);
  }

  const today = new Date().toISOString().slice(0, 10);

  const sitemapUrls = routes
    .map((route) => {
      const loc = `${SITE.url}${route.path === "/" ? "/" : route.path}`;
      const lastmod = route.lastModified || today;
      return [
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changeFrequency}</changefreq>`,
        `    <priority>${route.priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  await fs.writeFile(
    path.join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
    "utf8",
  );

  await fs.writeFile(
    path.join(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
    "utf8",
  );

  const items = getPosts()
    .map((post) => {
      const url = `${SITE.url}/blog/${post.slug}/`;
      const pubDate = post.date
        ? new Date(`${post.date}T00:00:00Z`).toUTCString()
        : new Date().toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  await fs.writeFile(
    path.join(distDir, "rss.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${escapeXml(SITE.name)} — Blog</title>\n    <link>${SITE.url}/blogs/</link>\n    <description>${escapeXml(SITE.description)}</description>\n    <language>en</language>\n${items}\n  </channel>\n</rss>\n`,
    "utf8",
  );

  console.log("[prerender] wrote sitemap.xml, robots.txt, rss.xml");
}

main().catch((error) => {
  console.error("[prerender] failed:", error);
  process.exitCode = 1;
});
