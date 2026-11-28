"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type TocEntry = {
  id: string;
  text: string;
  level: number;
};

/**
 * Sticky editorial table of contents with scroll-synced active heading tracking.
 * Uses IntersectionObserver + passive bottom-of-page guard so state updates only
 * when the active heading changes.
 */
export function ArticleToc({
  items,
  variant = "desktop",
}: {
  items: TocEntry[];
  variant?: "desktop" | "mobile";
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const syncActive = () => {
      // Activate the last heading scrolled past ~28% down the viewport.
      const cutoff = window.innerHeight * 0.28 + 32;
      let current = headings[0].id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= cutoff) {
          current = h.id;
        } else {
          break;
        }
      }
      // At page bottom, ensure the final heading can highlight cleanly.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        current = headings[headings.length - 1].id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    let rafId = 0;
    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          syncActive();
        });
      }
    };

    const obs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(schedule, {
            rootMargin: "-84px 0px -65% 0px",
            threshold: [0, 1],
          })
        : null;

    for (const h of headings) obs?.observe(h);
    syncActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  if (items.length === 0) return null;

  if (variant === "mobile") {
    return (
      <details className="group mb-8 max-w-[680px] border-b border-line/60 pb-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg2 [&::-webkit-details-marker]:hidden">
          Contents
          <span className="text-fg2 transition-transform duration-200 group-open:rotate-180">
            ↓
          </span>
        </summary>
        <ul className="mt-2 flex flex-col gap-2 border-l border-line pl-4 pb-2">
          {items.map((h) => {
            const active = activeId === h.id;
            return (
              <li key={h.id} className={h.level === 3 ? "pl-3" : undefined}>
                <a
                  href={`#${h.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "block text-[13px] transition-colors duration-200",
                    active
                      ? "font-medium text-accent"
                      : "text-fg2 hover:text-accent"
                  )}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </details>
    );
  }

  return (
    <aside className="hidden w-56 shrink-0 lg:block">
      <div className="sticky top-24">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg2">
          Contents
        </h2>
        <ul className="mt-4 flex flex-col gap-2 border-l border-line pl-4">
          {items.map((h) => {
            const active = activeId === h.id;
            return (
              <li
                key={h.id}
                className={cn("relative", h.level === 3 && "pl-3")}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[17px] top-1 bottom-1 w-[1.5px] bg-accent transition-[opacity,transform] duration-200 ease-[var(--ease-out)]",
                    h.level === 3 && "-left-[29px]",
                    active ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0"
                  )}
                />
                <a
                  href={`#${h.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "block text-[12px] leading-snug transition-[color,transform] duration-200 ease-[var(--ease-out)]",
                    active
                      ? "translate-x-0.5 font-medium text-accent"
                      : "text-fg2 hover:text-fg"
                  )}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
