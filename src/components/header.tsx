"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/95">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Left · wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="XCYRAXX home"
        >
          <LogoMark className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-mono text-[13px] font-medium tracking-[0.28em]">
            {site.name}
          </span>
        </Link>

        {/* Center · nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[13px] transition-colors",
                  active
                    ? "font-medium text-fg after:absolute after:inset-x-0 after:-bottom-[22px] after:h-[1.5px] after:bg-accent"
                    : "text-fg2 hover:text-fg"
                )}
              >
                {item.label}
              </Link>
            );
          })}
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
            className="flex h-11 w-11 items-center justify-center rounded text-fg2 transition-colors hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.6} />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.6} />
            )}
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
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line/70 bg-bg px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col">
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
                        "font-mono text-[11px]",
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
        </nav>
      )}
    </header>
  );
}
