import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-28 text-center sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        Error · 404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg">
        Page not found.
      </h1>
      <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-fg2">
        This route does not exist or moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded border border-line px-5 py-2.5 text-[13px] font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.6}
          />
          Back home
        </Link>
        <Link
          href="/projects"
          className="px-2 py-2.5 text-[13px] font-medium text-fg2 transition-colors hover:text-accent"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}
