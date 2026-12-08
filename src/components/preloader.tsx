"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Runs before first paint so entrance animations wait for the preloader. */
export const preloaderInitScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.setAttribute('data-preloader','active');}catch(e){}})();`;

const MIN_DISPLAY_MS = 1600;
const MAX_WAIT_MS = 2600;
const REVEAL_DURATION_MS = 760;
const TEXT_REVEAL_OFFSET_MS = 220;

export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "revealing" | "done">("loading");

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.removeAttribute("data-preloader");
      const id = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(id);
    }

    let finished = false;
    let revealTimer = 0;
    let textTimer = 0;
    let doneTimer = 0;
    let maxTimer = 0;
    const mountedAt = performance.now();

    const startReveal = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener("load", onLoad);
      window.clearTimeout(maxTimer);

      setPhase("revealing");

      textTimer = window.setTimeout(() => {
        root.removeAttribute("data-preloader");
      }, TEXT_REVEAL_OFFSET_MS);

      doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, REVEAL_DURATION_MS);
    };

    const scheduleReveal = () => {
      const elapsed = performance.now() - mountedAt;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      revealTimer = window.setTimeout(startReveal, remaining);
    };

    const onLoad = () => {
      scheduleReveal();
    };

    if (document.readyState === "complete") {
      scheduleReveal();
    } else {
      window.addEventListener("load", onLoad, { once: true });
      maxTimer = window.setTimeout(startReveal, MAX_WAIT_MS);
    }

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(revealTimer);
      window.clearTimeout(textTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(maxTimer);
      root.removeAttribute("data-preloader");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "preloader-overlay fixed inset-0 z-[90] flex items-center justify-center border-b border-accent/45 bg-bg",
        phase === "revealing" && "is-revealing"
      )}
    >
      <div
        className={cn(
          "transition-all duration-300 ease-[var(--ease-out)]",
          phase === "revealing" ? "scale-95 opacity-0" : "scale-100 opacity-100"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/loader-light.gif"
          alt=""
          width={800}
          height={600}
          decoding="async"
          fetchPriority="high"
          className="h-auto w-[min(76vw,380px)] select-none object-contain dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/loader-dark.gif"
          alt=""
          width={800}
          height={600}
          decoding="async"
          fetchPriority="high"
          className="hidden h-auto w-[min(76vw,380px)] select-none object-contain dark:block"
        />
      </div>
    </div>
  );
}
