import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  BLOG_CATEGORIES,
  formatDate,
  type BlogPost,
} from "@/lib/blog-content";

// Re-export shared pieces for convenience of server components.
export { BLOG_CATEGORIES, formatDate };
export type { BlogPost };

export const BLOG_DIR = path.join(process.cwd(), "content", "blog");

const CATEGORY_ALIASES: Record<string, string> = {
  security: "Security",
  research: "Research",
  "web-security": "Web Security",
  web: "Web Security",
  "mobile-security": "Mobile Security",
  mobile: "Mobile Security",
  tools: "Tools",
  ctfs: "CTFs",
  ctf: "CTFs",
  "lab-notes": "Lab Notes",
  lab: "Lab Notes",
  notes: "Lab Notes",
};

function normalizeCategory(value: string): string {
  const lower = value.trim().toLowerCase();
  return CATEGORY_ALIASES[lower] ?? value.trim();
}

function readingTimeMinutes(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const draft = data.draft === true;
    const date = draft ? undefined : data.date;

    return {
      slug,
      title: String(data.title ?? "Untitled"),
      description: String(data.description ?? ""),
      category: normalizeCategory(String(data.category ?? "Notes")),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      date,
      draft,
      readingTime: readingTimeMinutes(content),
      content,
    };
  });

  // Published posts first (newest first), then drafts.
  posts.sort((a, b) => {
    if (a.draft !== b.draft) return a.draft ? 1 : -1;
    if (!a.date && !b.date) return a.title.localeCompare(b.title);
    return String(b.date ?? "").localeCompare(String(a.date ?? ""));
  });

  return posts;
}

export function getPublishedPosts(): BlogPost[] {
  return getAllPosts().filter((p) => !p.draft);
}

export function getDraftPosts(): BlogPost[] {
  return getAllPosts().filter((p) => p.draft);
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}