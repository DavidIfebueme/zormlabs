import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingMinutes: number;
};

export type Post = PostMeta & {
  html: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

marked.setOptions({ gfm: true, breaks: false });

function postFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .sort();
}

function requireText(data: Record<string, unknown>, field: string, slug: string): string {
  const value = data[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`post "${slug}" is missing a ${field} string`);
  }
  return value.trim();
}

function parseDate(value: unknown, slug: string): string {
  if (value instanceof Date && !Number.isNaN(value.valueOf())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }
  throw new Error(`post "${slug}" needs a date in yyyy-mm-dd form`);
}

function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((tag): tag is string => typeof tag === "string")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

function readingMinutes(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-]+/g, " ");
  const words = plain.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

function readPostFile(fileName: string): Post {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(`post file "${fileName}" must use a lowercase kebab-case name`);
  }
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const html = marked.parse(parsed.content, { async: false, gfm: true });
  if (typeof html !== "string") {
    throw new Error(`post "${slug}" did not render to html`);
  }
  return {
    slug,
    title: requireText(data, "title", slug),
    description: requireText(data, "description", slug),
    date: parseDate(data.date, slug),
    tags: parseTags(data.tags),
    readingMinutes: readingMinutes(parsed.content),
    html,
  };
}

export function getAllPosts(): Post[] {
  return postFiles()
    .map(readPostFile)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getPost(slug: string): Post | null {
  if (!SLUG_PATTERN.test(slug)) return null;
  const fileName = `${slug}.md`;
  if (!postFiles().includes(fileName)) return null;
  return readPostFile(fileName);
}

export function getPostMeta(post: Post): PostMeta {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    tags: post.tags,
    readingMinutes: post.readingMinutes,
  };
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${date}T00:00:00Z`))
    .toLowerCase();
}
