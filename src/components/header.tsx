"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { LogoMark } from "@/components/logo-mark";
import { useTheme } from "@/components/theme-provider";
import { nav, site } from "@/lib/data/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Header() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const syncIndicator = useCallback(() => {
    const activeItem = nav.find((item) => isActive(pathname, item.href));
    const navEl = navRef.current;
    const linkEl = activeItem ? linkRefs.current[activeItem.href] : null;
    if (!navEl || !linkEl) {
      setIndicator((prev) => (prev.ready ? { ...prev, width: 0 } : prev));
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    setIndicator({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      ready: true,
    });
  }, [pathname]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(syncIndicator);
    const navEl = navRef.current;
    const ro =
      navEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => syncIndicator())
        : null;
    if (navEl && ro) ro.observe(navEl);
    return () => {
      window.cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [syncIndicator]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Left · wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="XCYRAXX home"
        >
          <LogoMark className="h-7 w-7 transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-110" />
          <span className="font-brand text-[21px] leading-none tracking-[0.14em] sm:text-[22px]">
            {site.name}
          </span>
        </Link>

        {/* Center · nav (desktop) */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden items-center gap-7 md:flex"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[13px] transition-colors duration-200",
                  active
                    ? cn(
                        "font-medium text-fg",
                        !indicator.ready &&
                          "after:absolute after:inset-x-0 after:-bottom-[22px] after:h-[1.5px] after:bg-accent"
                      )
                    : "text-fg2 hover:text-fg"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {indicator.ready && indicator.width > 0 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[22px] left-0 h-[1.5px] bg-accent transition-[transform,width] duration-300 ease-[var(--ease-out)] will-change-transform"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            />
          )}
        </nav>

        {/* Right · socials + theme */}
        <div className="flex items-center gap-1.5">
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden items-center rounded p-2 text-fg2 transition-colors hover:text-fg sm:flex"
          >
            <GithubIcon className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden items-center rounded p-2 text-fg2 transition-colors hover:text-fg sm:flex"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>

          <div className="mx-1 hidden h-5 w-px bg-line sm:block" />

          <button
            type="button"
            onClick={toggle}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="flex h-11 w-11 items-center justify-center rounded text-fg2 transition-colors hover:text-fg active:scale-95"
          >
            <span className="relative h-[18px] w-[18px]">
              <Sun
                className={cn(
                  "absolute inset-0 h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-[var(--ease-out)]",
                  theme === "dark"
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-45 scale-75 opacity-0"
                )}
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <Moon
                className={cn(
                  "absolute inset-0 h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-[var(--ease-out)]",
                  theme === "light"
                    ? "rotate-0 scale-100 opacity-100"
                    : "rotate-45 scale-75 opacity-0"
                )}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-11 w-11 items-center justify-center rounded text-fg2 transition-colors hover:text-fg md:hidden"
          >
            <span className="relative h-5 w-5">
              <X
                className={cn(
                  "absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200 ease-[var(--ease-out)]",
                  open
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-45 scale-75 opacity-0"
                )}
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <Menu
                className={cn(
                  "absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200 ease-[var(--ease-out)]",
                  open
                    ? "rotate-45 scale-75 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                )}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel — smooth grid collapse without abrupt mount/unmount */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        aria-hidden={!open}
        inert={open ? undefined : true}
        className={cn(
          "grid bg-bg transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] md:hidden",
          open
            ? "grid-rows-[1fr] border-t border-line/70 opacity-100"
            : "pointer-events-none grid-rows-[0fr] border-0 opacity-0"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="flex flex-col px-5 py-4">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={cn(
                      "flex items-center justify-between border-b border-line/50 py-3 text-[15px] transition-colors last:border-none",
                      active ? "font-medium text-fg" : "text-fg2 hover:text-fg"
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "font-mono text-[11px] transition-transform duration-200",
                        active ? "text-accent" : "text-fg2"
                      )}
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
            <li className="flex items-center gap-2 pt-3">
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
                className="-ml-2.5 flex h-11 w-11 items-center justify-center rounded text-fg2 transition-colors hover:text-fg"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" strokeWidth={1.6} />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded text-fg2 transition-colors hover:text-fg"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" strokeWidth={1.6} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
