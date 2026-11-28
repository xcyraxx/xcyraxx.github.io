import Link from "next/link";
import { formatDate, type BlogPost } from "@/lib/blog-content";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-1.5 border-b border-line/60 py-6 transition-colors last:border-none"
    >
      <div className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-fg2">
        {post.draft ? (
          <span className="inline-flex items-center gap-1.5 text-fg2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Draft
          </span>
        ) : (
          <span>{formatDate(post.date!)}</span>
        )}
        <span aria-hidden="true">·</span>
        <span className="text-accent">{post.category}</span>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
      </div>

      <h3 className="flex items-start justify-between gap-4 text-[17px] font-medium leading-snug tracking-tight text-fg transition-colors group-hover:text-accent sm:text-lg">
        {post.title}
        <span
          aria-hidden="true"
          className="mt-0.5 shrink-0 font-mono text-fg2 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
        >
          →</span>
      </h3>

      <p className="max-w-2xl text-[14px] leading-relaxed text-fg2">
        {post.description}
      </p>
    </Link>
  );
}