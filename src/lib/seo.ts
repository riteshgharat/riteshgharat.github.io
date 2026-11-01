import { getPost, getProject, getPosts, getProjects } from "./content";
import type { Post, Project } from "./content";

export const SITE = {
  name: "Ritesh Gharat",
  author: "Ritesh Gharat",
  url: "https://riteshgharat.me",
  locale: "en_IN",
  title: "ritesh gharat",
  description:
    "Software engineer based in Mumbai. I build things for the web, write about what I learn, and share the projects I am working on.",
  ogImage: "/og-image.png",
  twitter: "hsetir_0",
  github: "riteshgharat",
  linkedin: "riteshgharat",
} as const;

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  type: "website" | "article";
  robots: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags: string[];
  jsonLd: Record<string, unknown>[];
}

const HOME_CANONICAL = `${SITE.url}/`;

/**
 * Page routes keep their trailing slash (`/blogs/`, `/blog/<slug>/`); assets
 * keep whatever they were given (`/og-image.png`).
 */
export function absoluteUrl(pathname: string): string {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (withSlash === "/") return HOME_CANONICAL;
  return `${SITE.url}${withSlash}`;
}

function absoluteImage(value: string): string {
  if (!value) return absoluteUrl(SITE.ogImage);
  if (/^https?:\/\//i.test(value)) return value;
  return absoluteUrl(value.startsWith("/") ? value : `/${value}`);
}

function withSiteName(title: string): string {
  return `${title.toLowerCase()} | ${SITE.name.toLowerCase()}`;
}

function personNode(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": `${HOME_CANONICAL}#person`,
    name: SITE.author,
    url: HOME_CANONICAL,
    jobTitle: "Software Engineer",
    sameAs: [
      `https://github.com/${SITE.github}`,
      `https://www.linkedin.com/in/${SITE.linkedin}`,
      `https://twitter.com/${SITE.twitter}`,
    ],
  };
}

function homeMeta(): SeoMeta {
  return {
    title: SITE.title,
    description: SITE.description,
    canonical: HOME_CANONICAL,
    image: absoluteUrl(SITE.ogImage),
    imageAlt: `${SITE.name} — portfolio`,
    type: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    tags: [],
    jsonLd: [
      {
        "@type": "WebSite",
        "@id": `${HOME_CANONICAL}#website`,
        url: HOME_CANONICAL,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${HOME_CANONICAL}#person` },
      },
      personNode(),
    ],
  };
}

function blogIndexMeta(): SeoMeta {
  const canonical = absoluteUrl("/blogs/");
  const posts = getPosts();
  return {
    title: withSiteName("Blog"),
    description:
      "Notes and write-ups from Ritesh Gharat — things I build, break and learn while working on software.",
    canonical,
    image: absoluteUrl(SITE.ogImage),
    imageAlt: "Ritesh Gharat — blog",
    type: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    tags: [],
    jsonLd: [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: withSiteName("Blog"),
        description: "Notes and write-ups on software engineering.",
        isPartOf: { "@id": `${HOME_CANONICAL}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.slice(0, 25).map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(`/blog/${post.slug}/`),
            name: post.title,
          })),
        },
      },
    ],
  };
}

function postMeta(post: Post): SeoMeta {
  const canonical = absoluteUrl(`/blog/${post.slug}/`);
  const image = absoluteImage(post.cover);
  return {
    title: withSiteName(post.title),
    description: post.description,
    canonical,
    image,
    imageAlt: post.title,
    type: "article",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    publishedTime: post.date || undefined,
    modifiedTime: post.date || undefined,
    tags: post.tags,
    jsonLd: [
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: post.title,
        description: post.description,
        url: canonical,
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        datePublished: post.date || undefined,
        dateModified: post.date || undefined,
        inLanguage: "en",
        articleSection: "Blog",
        keywords: post.tags.length > 0 ? post.tags.join(", ") : undefined,
        image: [image],
        author: {
          "@type": "Person",
          name: post.author,
          url: HOME_CANONICAL,
        },
        publisher: { "@id": `${HOME_CANONICAL}#person` },
        isPartOf: { "@id": `${HOME_CANONICAL}#website` },
      },
    ],
  };
}

function projectsIndexMeta(): SeoMeta {
  const canonical = absoluteUrl("/projects/");
  const projects = getProjects();
  return {
    title: withSiteName("Projects"),
    description:
      "Things I have designed and built — side projects, experiments and production work by Ritesh Gharat.",
    canonical,
    image: absoluteUrl(SITE.ogImage),
    imageAlt: "Ritesh Gharat — projects",
    type: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    tags: [],
    jsonLd: [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: withSiteName("Projects"),
        description: "A selection of projects and experiments.",
        isPartOf: { "@id": `${HOME_CANONICAL}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.slice(0, 25).map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(`/projects/${project.slug}/`),
            name: project.title,
          })),
        },
      },
    ],
  };
}

function projectMeta(project: Project): SeoMeta {
  const canonical = absoluteUrl(`/projects/${project.slug}/`);
  const image = absoluteImage(project.cover);
  const sameAs = [project.demo, project.repo].filter((value) => value);
  return {
    title: withSiteName(project.title),
    description: project.description,
    canonical,
    image,
    imageAlt: project.title,
    type: "article",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    modifiedTime: project.date || undefined,
    tags: project.tags,
    jsonLd: [
      {
        "@type": "CreativeWork",
        "@id": `${canonical}#project`,
        name: project.title,
        description: project.description,
        url: canonical,
        dateCreated: project.year || undefined,
        keywords: project.tags.length > 0 ? project.tags.join(", ") : undefined,
        image: [image],
        codeRepository: project.repo || undefined,
        sameAs: sameAs.length > 0 ? sameAs : undefined,
        author: { "@id": `${HOME_CANONICAL}#person` },
        isPartOf: { "@id": `${HOME_CANONICAL}#website` },
      },
    ],
  };
}

function notFoundMeta(): SeoMeta {
  return {
    title: withSiteName("Page not found"),
    description:
      "This page could not be found. Head back to the portfolio to explore projects and writing.",
    canonical: absoluteUrl("/404"),
    image: absoluteUrl(SITE.ogImage),
    imageAlt: SITE.name,
    type: "website",
    robots: "noindex, follow",
    tags: [],
    jsonLd: [
      {
        "@type": "WebPage",
        name: withSiteName("Page not found"),
        url: absoluteUrl("/404"),
        isPartOf: { "@id": `${HOME_CANONICAL}#website` },
      },
    ],
  };
}

/** Resolve SEO metadata for any route. Pure — safe on both client and server. */
export function buildSeo(pathname: string): SeoMeta {
  const withoutQuery = pathname.split("?")[0].split("#")[0] || "/";
  const path =
    withoutQuery === "/" ? "/" : withoutQuery.replace(/\/+$/, "") || "/";

  if (path === "/") return homeMeta();
  if (path === "/blogs") return blogIndexMeta();
  if (path === "/projects") return projectsIndexMeta();

  const postMatch = /^\/blog\/([^/]+)$/.exec(path);
  if (postMatch) {
    const slug = decodeURIComponent(postMatch[1]);
    const post = getPost(slug);
    return post ? postMeta(post) : notFoundMeta();
  }

  const projectMatch = /^\/projects\/([^/]+)$/.exec(path);
  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const project = getProject(slug);
    return project ? projectMeta(project) : notFoundMeta();
  }

  return notFoundMeta();
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function serializeJsonLd(meta: SeoMeta): string {
  const graph = {
    "@context": "https://schema.org",
    "@graph": meta.jsonLd,
  };
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}

/**
 * Renders the `<head>` tags for a route as an HTML string.
 * Used by the prerender step and by the client-side `<Seo />` component, so
 * static pages and client navigation always agree.
 */
export function renderHeadTags(meta: SeoMeta): string {
  const attr = "data-seo-managed";
  const tags: string[] = [
    `<title ${attr}>${escapeHtml(meta.title)}</title>`,
    `<meta ${attr} name="description" content="${escapeHtml(meta.description)}" />`,
    `<link ${attr} rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `<meta ${attr} name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<meta ${attr} name="author" content="${escapeHtml(SITE.author)}" />`,
    `<meta ${attr} property="og:type" content="${meta.type}" />`,
    `<meta ${attr} property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta ${attr} property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta ${attr} property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta ${attr} property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta ${attr} property="og:image" content="${escapeHtml(meta.image)}" />`,
    `<meta ${attr} property="og:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
    `<meta ${attr} property="og:locale" content="${SITE.locale}" />`,
    `<meta ${attr} name="twitter:card" content="summary_large_image" />`,
    `<meta ${attr} name="twitter:site" content="@${SITE.twitter}" />`,
    `<meta ${attr} name="twitter:creator" content="@${SITE.twitter}" />`,
    `<meta ${attr} name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta ${attr} name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta ${attr} name="twitter:image" content="${escapeHtml(meta.image)}" />`,
  ];

  if (meta.publishedTime) {
    tags.push(
      `<meta ${attr} property="article:published_time" content="${escapeHtml(meta.publishedTime)}" />`,
    );
  }
  if (meta.modifiedTime) {
    tags.push(
      `<meta ${attr} property="article:modified_time" content="${escapeHtml(meta.modifiedTime)}" />`,
    );
  }
  for (const tag of meta.tags) {
    tags.push(
      `<meta ${attr} property="article:tag" content="${escapeHtml(tag)}" />`,
    );
  }

  tags.push(
    `<script ${attr} type="application/ld+json">${serializeJsonLd(meta)}</script>`,
  );

  return tags.join("\n    ");
}

/**
 * Applies SEO metadata to the live document. Client-side navigation only —
 * no-op during SSR.
 */
export function applySeo(meta: SeoMeta): void {
  if (typeof document === "undefined") return;

  document.head
    .querySelectorAll("[data-seo-managed]")
    .forEach((node) => node.remove());

  const parsed = new DOMParser().parseFromString(
    `<head>${renderHeadTags(meta)}</head>`,
    "text/html",
  );

  Array.from(parsed.head.children).forEach((node) => {
    document.head.appendChild(document.importNode(node, true));
  });

  document.title = meta.title;
}
