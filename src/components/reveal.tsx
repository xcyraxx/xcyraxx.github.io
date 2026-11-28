"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    let rafId = 0;

    const reveal = () => {
      if (done) return;
      done = true;
      setVisible(true);
      obs?.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      if (rafId) window.cancelAnimationFrame(rafId);
    };

    const checkPosition = () => {
      rafId = 0;
      if (done) return;
      const rect = el.getBoundingClientRect();
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      // Reveal when ~10% inside bottom edge OR when page is scrolled to bottom.
      if (rect.top <= window.innerHeight * 0.9 || (atBottom && rect.top <= window.innerHeight)) {
        reveal();
      }
    };

    const scheduleCheck = () => {
      if (done || rafId) return;
      rafId = window.requestAnimationFrame(checkPosition);
    };

    let obs: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal();
              break;
            }
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
      );
      obs.observe(el);
    } else {
      scheduleCheck();
    }

    // Immediate position check + scroll fallback so fast jumps never leave sections hidden.
    scheduleCheck();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
