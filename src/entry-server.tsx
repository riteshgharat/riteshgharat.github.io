import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { getPosts, getProjects } from "./lib/content";
import { buildSeo, renderHeadTags, SITE } from "./lib/seo";

export interface RouteInfo {
  path: string;
  lastModified?: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}

/**
 * Renders one route to HTML plus its `<head>` tags.
 * Called by `scripts/prerender.mjs` for every route at build time.
 */
export function render(url: string): { html: string; head: string } {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );

  return { html, head: renderHeadTags(buildSeo(url)) };
}

/** Every URL that should be emitted as static HTML + listed in the sitemap. */
export function getRoutes(): RouteInfo[] {
  const posts = getPosts();
  const projects = getProjects();

  return [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/projects/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blogs/", changeFrequency: "weekly", priority: 0.9 },
    ...projects.map<RouteInfo>((project) => ({
      path: `/projects/${project.slug}/`,
      lastModified: project.date || undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...posts.map<RouteInfo>((post) => ({
      path: `/blog/${post.slug}/`,
      lastModified: post.date || undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}

export { getPosts, getProjects, SITE };
