/**
 * Blog types and pure helpers shared between server and client.
 * Kept free of Node-only imports (no `fs`, no `path`) so client
 * components can import it safely.
 */

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  /** ISO date string — only present when the post is published. */
  date?: string;
  draft: boolean;
  readingTime: string;
  content: string;
};

export const BLOG_CATEGORIES = [
  "Security",
  "Research",
  "Web Security",
  "Mobile Security",
  "Tools",
  "CTFs",
  "Technical Notes",
] as const;

export function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}