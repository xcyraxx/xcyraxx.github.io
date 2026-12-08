import type { CSSProperties, ReactNode } from "react";
import { BlogArt, HeroArt } from "@/components/geo-art";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function PageIntro({
  label,
  title,
  lede,
  art = "blog",
  children,
}: {
  label: string;
  title: string;
  lede?: string;
  art?: "blog" | "hero";
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
      <Reveal>
        <div className="grid items-end gap-8 md:grid-cols-[1fr_220px]">
          <div>
            <p
              className="animate-rise font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
              style={{ "--d": 0 } as CSSProperties}
            >
              {label}
            </p>
            <h1
              className="animate-rise mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl"
              style={{ "--d": 1 } as CSSProperties}
            >
              {title}
            </h1>
            {lede && (
              <p
                className="animate-rise mt-4 max-w-2xl text-[15px] leading-relaxed text-fg2"
                style={{ "--d": 2 } as CSSProperties}
              >
                {lede}
              </p>
            )}
            {children && (
              <div
                className="animate-rise"
                style={{ "--d": lede ? 3 : 2 } as CSSProperties}
              >
                {children}
              </div>
            )}
          </div>
          <div className="animate-rise hidden md:block" style={{ "--d": 2 } as CSSProperties}>
            {art === "hero" ? (
              <HeroArt className="ml-auto w-44 text-muted" />
            ) : (
              <BlogArt className="ml-auto w-44 text-muted" />
            )}
          </div>
        </div>
        <div className="reveal-rule mt-10 h-px w-full bg-line/70" />
      </Reveal>
    </section>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-line/70", className)} />;
}