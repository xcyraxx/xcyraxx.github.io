import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import {
  formatDate,
  getAllPosts,
  getPost,
  type BlogPost,
} from "@/lib/blog";
import { site } from "@/lib/data/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: `${post.title} · XCYRAXX`,
      description: post.description,
      type: "article",
    },
  };
}

function createHeadingSlugger() {
  const counts = new Map<string, number>();
  return (rawText: string) => {
    const base =
      rawText
        .toLowerCase()
        .replace(/[`*_~]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-") || "section";
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen}`;
  };
}

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const el = node as { props?: { children?: ReactNode } };
    return extractText(el.props?.children);
  }
  return "";
}

function buildToc(post: BlogPost) {
  const nextId = createHeadingSlugger();
  const withoutCodeBlocks = post.content.replace(/```[\s\S]*?```/g, "");
  return withoutCodeBlocks.split("\n").flatMap((line) => {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) return [];
    const text = m[2].replace(/[*`]/g, "").trim();
    return [
      {
        level: m[1].length,
        text,
        id: nextId(text),
      },
    ];
  });
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const mdxSlug = createHeadingSlugger();

  const { content } = await compileMDX({
    source: post.content,
    components: {
      h2: ({ children, id, ...props }: ComponentPropsWithoutRef<"h2">) => (
        <h2 id={id ?? mdxSlug(extractText(children))} {...props}>
          {children}
        </h2>
      ),
      h3: ({ children, id, ...props }: ComponentPropsWithoutRef<"h3">) => (
        <h3 id={id ?? mdxSlug(extractText(children))} {...props}>
          {children}
        </h3>
      ),
    },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHighlight],
      },
    },
  });

  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  const nextPost = idx > 0 ? posts[idx - 1] : undefined;
  const prevPost = idx >= 0 && idx < posts.length - 1 ? posts[idx + 1] : undefined;

  const related = posts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  const toc = buildToc(post);

  return (
    <article>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto w-full max-w-6xl px-5 pt-10 sm:px-8"
      >
        <ol className="flex items-center gap-2 font-mono text-[11px] text-fg2">
          <li>
            <Link href="/" className="transition-colors hover:text-fg">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="transition-colors hover:text-fg">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-fg2">{post.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8">
        <div className="max-w-3xl">
          {post.draft && (
            <p className="mb-5 inline-flex items-center gap-2 border border-line bg-bg2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Draft · not yet published
            </p>
          )}
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {post.category}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 text-[15px] leading-relaxed text-fg2">
              {post.description}
            </p>
          )}
          <div className="mt-6 flex items-center gap-2 font-mono text-[12px] text-fg2">
            <span>{post.draft ? "In progress" : formatDate(post.date!)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>
        </div>
        <div className="mt-8 h-px w-full bg-line/70" />
      </header>

      {/* Body */}
      <div className="mx-auto flex w-full max-w-6xl gap-14 px-5 pt-10 sm:px-8 lg:px-8">
        <div className="min-w-0 flex-1">
          {toc.length > 0 && (
            <details className="group mb-8 max-w-[680px] border-b border-line/60 pb-3 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg2 [&::-webkit-details-marker]:hidden">
                Contents
                <span className="text-fg2 transition-transform group-open:rotate-180">
                  ↓
                </span>
              </summary>
              <ul className="mt-2 flex flex-col gap-2 border-l border-line pl-4 pb-2">
                {toc.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
                    <a
                      href={`#${h.id}`}
                      className="text-[13px] text-fg2 transition-colors hover:text-accent"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <div className="animate-rise max-w-[680px]">
            <div className="prose prose-fg">{content}</div>
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-12 flex max-w-[680px] flex-wrap gap-2 border-t border-line/60 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-fg2"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Prev / next */}
          <div className="mt-12 grid max-w-[680px] gap-6 border-t border-line/60 pt-8 sm:grid-cols-2">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group block"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg2">
                  ← Older
                </span>
                <span className="mt-2 block text-[14px] text-fg2 transition-colors group-hover:text-accent">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group block sm:text-right"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg2">
                  Newer →
                </span>
                <span className="mt-2 block text-[14px] text-fg2 transition-colors group-hover:text-accent">
                  {nextPost.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>

        {/* TOC */}
        {toc.length > 0 && (
          <aside className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-24">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg2">
                Contents
              </h2>
              <ul className="mt-4 flex flex-col gap-2 border-l border-line pl-4">
                {toc.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
                    <a
                      href={`#${h.id}`}
                      className="text-[12px] text-fg2 transition-colors hover:text-accent"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            More in {post.category}
          </h2>
          <div className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group border-t border-line/60 pt-4"
              >
                <span className="font-mono text-[11px] text-fg2">
                  {p.draft ? "Draft" : formatDate(p.date!)}
                </span>
                <span className="mt-1.5 block text-[15px] font-medium text-fg transition-colors group-hover:text-accent">
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="sr-only">
        Published by {site.fullName}.
      </p>
    </article>
  );
}
