"use client";

import Link from "next/link";
import { Search, ArrowUpRight, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { BLOG_CATEGORIES, formatDate, type BlogPost } from "@/lib/blog-content";
import { cn } from "@/lib/utils";
import { PostCard } from "./post-card";

const PER_PAGE = 6;

type FiltersProps = {
  query: string;
  setQuery: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
};

function CategoryList({
  category,
  setCategory,
}: Pick<FiltersProps, "category" | "setCategory">) {
  const items = ["All", ...BLOG_CATEGORIES];
  return (
    <div>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg2">
        Categories
      </h2>
      <ul className="mt-3 flex flex-col">
        {items.map((c) => {
          const active = category === c;
          return (
            <li key={c}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={cn(
                  "flex w-full items-center justify-between py-1.5 text-left text-[13px] transition-colors",
                  active ? "font-medium text-fg" : "text-fg2 hover:text-fg"
                )}
              >
                <span>{c}</span>
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    active ? "bg-accent" : "bg-line"
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SearchField({
  query,
  setQuery,
}: Pick<FiltersProps, "query" | "setQuery">) {
  return (
    <label className="block">
      <span className="sr-only">Search articles</span>
      <span className="relative block">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg2"
          strokeWidth={1.6}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles…"
          className="w-full rounded border border-line bg-bg py-2.5 pl-9 pr-8 font-mono text-[13px] text-fg outline-none placeholder:text-fg2 focus:border-accent/60 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-fg2 transition-colors hover:text-fg"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
        )}
      </span>
    </label>
  );
}

function RecentPosts({ posts }: { posts: BlogPost[] }) {
  const recent = posts.slice(0, 4);
  return (
    <div>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg2">
        Recent
      </h2>
      <ul className="mt-3 flex flex-col gap-3">
        {recent.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className="group block text-[13px] leading-snug text-fg2 transition-colors hover:text-fg"
            >
              <span className="transition-colors group-hover:text-accent">
                {p.title}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-fg2">
                {p.draft ? "Draft" : formatDate(p.date!)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BlogClient({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PER_PAGE);
  const deferredQuery = useDeferredValue(query);

  const handleQueryChange = (next: string) => {
    setQuery(next);
    setVisible(PER_PAGE);
  };

  const handleCategoryChange = (next: string) => {
    setCategory(next);
    setVisible(PER_PAGE);
  };

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.description, p.category, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [posts, deferredQuery, category]);

  const shown = filtered.slice(0, visible);
  const hasMore = filtered.length > visible;
  const nonePublished = posts.every((p) => p.draft);
  const hasActiveFilter = query.trim().length > 0 || category !== "All";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_260px]">
      {/* Main list */}
      <div>
        {/* Mobile filters (collapsible, positioned above list for immediate access) */}
        <details className="group mb-4 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between border-b border-line/60 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em] text-fg2 [&::-webkit-details-marker]:hidden">
            <span>
              Search &amp; filter
              {hasActiveFilter && (
                <span className="ml-2 text-accent">
                  · {category !== "All" ? category : "Filtered"}
                </span>
              )}
            </span>
            <span className="text-fg2 transition-transform group-open:rotate-180">
              ↓
            </span>
          </summary>
          <div className="flex flex-col gap-6 border-b border-line/60 py-6">
            <SearchField query={query} setQuery={handleQueryChange} />
            <CategoryList
              category={category}
              setCategory={handleCategoryChange}
            />
          </div>
        </details>

        {shown.length === 0 ? (
          <div className="border-b border-line/60 py-12 text-center">
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-fg2">
              No match
            </p>
            <h3 className="mt-3 text-lg font-medium text-fg">
              No articles found
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-[14px] text-fg2">
              {hasActiveFilter
                ? "Try a different search term or category."
                : nonePublished
                  ? "No published articles yet. Drafts and working notes appear here."
                  : "Check back soon."}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setVisible(PER_PAGE);
                }}
                className="mt-5 rounded border border-line px-4 py-2 font-mono text-[12px] text-fg2 transition-colors hover:border-accent/60 hover:text-accent"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div>
            {shown.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {shown.length > 0 && (
          <div className="mt-8 flex items-center justify-between">
            <p className="font-mono text-[12px] text-fg2">
              {shown.length} of {filtered.length}
            </p>
            {hasMore && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + PER_PAGE)}
                className="group inline-flex items-center gap-2 rounded border border-line px-4 py-2 font-mono text-[12px] text-fg2 transition-colors hover:border-accent/60 hover:text-accent"
              >
                Load more
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col gap-8">
          <SearchField query={query} setQuery={handleQueryChange} />
          <CategoryList
            category={category}
            setCategory={handleCategoryChange}
          />
          <RecentPosts posts={posts} />
        </div>
      </aside>
    </div>
  );
}
