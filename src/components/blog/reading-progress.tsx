"use client";

import { useEffect, useRef } from "react";

/**
 * Hairline reading progress bar fixed below the sticky header.
 * Updates directly via transform: scaleX(...) inside requestAnimationFrame so scrolling
 * causes zero React re-renders.
 */
export function ReadingProgress({ targetId = "article-body" }: { targetId?: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const target = document.getElementById(targetId);
      let progress = 0;

      if (target) {
        const rect = target.getBoundingClientRect();
        const total = Math.max(1, target.offsetHeight - window.innerHeight * 0.45);
        const passed = window.innerHeight * 0.25 - rect.top;
        progress = Math.min(1, Math.max(0, passed / total));
      } else {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }

      bar.style.transform = `scale3d(${progress}, 1, 1)`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2.5px] bg-line/20"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-accent will-change-transform"
        style={{ transform: "scale3d(0, 1, 1)" }}
      />
    </div>
  );
}
