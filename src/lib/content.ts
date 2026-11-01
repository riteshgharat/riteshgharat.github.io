/**
 * Markdown content layer for blogs + projects.
 *
 * Files are collected eagerly at build time with `import.meta.glob`, so the same
 * data is available to the browser bundle, the SSR bundle and the prerender
 * step. Nothing here touches `window` or `document`.
 */

export type FrontmatterValue = string | string[] | boolean;
export type Frontmatter = Record<string, FrontmatterValue>;

export interface ContentBase {
  /** URL slug — frontmatter `slug` or the filename. */
  slug: string;
  title: string;
  /** Meta description / preview text. */
  description: string;
  /** ISO date (YYYY-MM-DD) when present, otherwise "". */
  date: string;
  tags: string[];
  cover: string;
  draft: boolean;
  /** Markdown body with frontmatter removed. */
  content: string;
}

export interface Post extends ContentBase {
  kind: "post";
  author: string;
  readingTime: number;
}

export interface Project extends ContentBase {
  kind: "project";
  status: string;
  demo: string;
  repo: string;
  year: string;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Drafts are visible in dev, hidden from production builds. */
const includeDrafts = !import.meta.env.PROD;

function parseScalar(input: string): FrontmatterValue {
  const value = input.trim();
  if (value === "true") return true;
  if (value === "false") return false;
  const quoted = value.match(/^(["'])([\s\S]*)\1$/);
  return quoted ? quoted[2] : value;
}

function parseInlineList(input: string): string[] {
  return input
    .replace(/^\[/, "")
    .replace(/\]$/, "")
    .split(",")
    .map((item) => String(parseScalar(item)))
    .filter((item) => item !== "");
}

/**
 * Minimal YAML-subset parser for the frontmatter this site uses:
 * scalars, quoted strings, inline arrays, block arrays and | / > blocks.
 */
export function parseFrontmatter(raw: string): {
  data: Frontmatter;
  content: string;
} {
  const normalized = raw.replace(/^\uFEFF/, "");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(normalized);
  if (!match) return { data: {}, content: normalized.trim() };

  const data: Frontmatter = {};
  const lines = match[1].split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim() || line.trimStart().startsWith("#")) continue;

    const pair = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (!pair) continue;

    const key = pair[1];
    const rest = pair[2].trim();

    if (rest === "") {
      const items: string[] = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
        i += 1;
        items.push(String(parseScalar(lines[i].replace(/^\s*-\s+/, ""))));
      }
      data[key] = items.length > 0 ? items : "";
      continue;
    }

    if (rest.startsWith("[") && rest.endsWith("]")) {
      data[key] = parseInlineList(rest);
      continue;
    }

    if (rest === "|" || rest === ">") {
      const block: string[] = [];
      let indent = Number.POSITIVE_INFINITY;
      while (
        i + 1 < lines.length &&
        (lines[i + 1].trim() === "" || /^\s+/.test(lines[i + 1]))
      ) {
        const next = lines[i + 1];
        if (next.trim() !== "") {
          indent = Math.min(
            indent,
            (next.match(/^\s*/) as RegExpMatchArray)[0].length,
          );
        }
        block.push(next);
        i += 1;
      }
      const safeIndent = Number.isFinite(indent) ? indent : 0;
      const value = block
        .map((item) => item.slice(safeIndent))
        .join("\n")
        .trim();
      data[key] = rest === "|" ? value : value.replace(/\n+/g, " ");
      continue;
    }

    data[key] = parseScalar(rest);
  }

  return { data, content: normalized.slice(match[0].length).trim() };
}

function text(data: Frontmatter, key: string): string {
  const value = data[key];
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.join(", ");
  return "";
}

function list(data: Frontmatter, key: string): string[] {
  const value = data[key];
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function flag(data: Frontmatter, key: string): boolean {
  const value = data[key];
  return typeof value === "boolean" ? value : value === "true";
}

/** Strip markdown/HTML down to readable text for descriptions. */
export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/[*_~>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deriveDescription(markdown: string): string {
  const plain = stripMarkdown(markdown);
  if (plain.length <= 160) return plain;
  const clipped = plain.slice(0, 157).replace(/\s+\S*$/, "");
  return `${clipped}…`;
}

function readingTime(markdown: string): number {
  const words = stripMarkdown(markdown).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

const blogFiles = import.meta.glob("../../blogs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const projectFiles = import.meta.glob("../../projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function fileSlug(path: string): string {
  const file = path.split("/").pop() ?? "";
  return file.replace(/\.md$/i, "").toLowerCase();
}

/**
 * Drops a leading `# Title` line that merely repeats the page heading, so
 * posts do not render the title twice.
 */
function stripLeadingHeading(content: string, title: string): string {
  const match = /^#\s+(.+?)\r?\n+/.exec(content);
  if (!match) return content;
  if (match[1].trim().toLowerCase() !== title.trim().toLowerCase()) {
    return content;
  }
  return content.slice(match[0].length);
}

function fromFile(path: string, raw: string): ContentBase {
  const { data, content } = parseFrontmatter(raw);
  const fallbackSlug = fileSlug(path);
  const title = text(data, "title") || fallbackSlug;
  const body = stripLeadingHeading(content, title);
  return {
    slug: (text(data, "slug") || fallbackSlug).toLowerCase(),
    title,
    description: text(data, "description") || deriveDescription(body),
    date: text(data, "date"),
    tags: list(data, "tags"),
    cover: text(data, "cover") || text(data, "image"),
    draft: flag(data, "draft"),
    content: body,
  };
}

const posts: Post[] = Object.entries(blogFiles)
  .filter(([path]) => !(path.split("/").pop() ?? "").startsWith("_"))
  .map(([path, raw]) => {
    const base = fromFile(path, raw);
    const { data } = parseFrontmatter(raw);
    return {
      ...base,
      kind: "post" as const,
      author: text(data, "author") || "Ritesh Gharat",
      readingTime: readingTime(base.content),
    };
  })
  .filter((post) => includeDrafts || !post.draft)
  .sort(
    (a, b) =>
      (b.date || "").localeCompare(a.date || "") ||
      a.title.localeCompare(b.title),
  );

const projects: Project[] = Object.entries(projectFiles)
  .filter(([path]) => !(path.split("/").pop() ?? "").startsWith("_"))
  .map(([path, raw]) => {
    const base = fromFile(path, raw);
    const { data } = parseFrontmatter(raw);
    return {
      ...base,
      kind: "project" as const,
      status: text(data, "status"),
      demo: text(data, "demo"),
      repo: text(data, "repo"),
      year: text(data, "year") || base.date.slice(0, 4),
    };
  })
  .filter((project) => includeDrafts || !project.draft)
  // Chronological: newest first, tie-broken by title.
  .sort(
    (a, b) =>
      (b.date || "").localeCompare(a.date || "") ||
      a.title.localeCompare(b.title),
  );

export function getPosts(): Post[] {
  return posts;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Deterministic date formatting (no locale/timezone drift between SSR and client). */
export function formatDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return value;
  return `${month} ${Number(match[3])}, ${match[1]}`;
}
