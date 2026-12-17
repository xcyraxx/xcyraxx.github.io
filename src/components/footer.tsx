import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { OrnamentArt } from "@/components/geo-art";
import { LogoMark } from "@/components/logo-mark";
import { nav, site } from "@/lib/data/site";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line/70">
      <OrnamentArt className="pointer-events-none absolute right-6 top-[-60px] h-28 w-28 text-muted opacity-60" />
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="XCYRAXX home"
            >
              <LogoMark className="h-6 w-6" />
              <span className="font-brand text-[19px] leading-none tracking-[0.14em]">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-fg2">
              Offensive security portfolio and research notes of {site.fullName}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:justify-self-center">
            <ul className="flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-fg2 transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-1.5 py-1.5 text-[13px] text-fg2 transition-colors hover:text-fg"
              >
                <GithubIcon className="h-4 w-4" strokeWidth={1.6} />
                GitHub
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-1.5 py-1.5 text-[13px] text-fg2 transition-colors hover:text-fg"
              >
                <LinkedinIcon className="h-4 w-4" strokeWidth={1.6} />
                LinkedIn
              </a>
              <a
                href={site.links.email}
                aria-label="Email"
                className="flex items-center gap-1.5 py-1.5 text-[13px] text-fg2 transition-colors hover:text-fg"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
                Email
              </a>
              <a
                href={site.links.resume}
                target="_blank"
                rel="noreferrer"
                aria-label="Resume PDF"
                className="flex items-center gap-1.5 py-1.5 text-[13px] text-fg2 transition-colors hover:text-fg"
              >
                <FileText className="h-4 w-4" strokeWidth={1.6} />
                Resume
              </a>
            </div>
            <p className="mt-4 text-[12px] text-fg2 md:text-right">
              © 2026 {site.fullName}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
