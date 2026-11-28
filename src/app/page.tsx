import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroArt } from "@/components/geo-art";
import { PostCard } from "@/components/blog/post-card";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { getPublishedPosts } from "@/lib/blog";
import {
  certifications,
  leadership,
} from "@/lib/data/experience";
import { ctfResults, firstPlaces } from "@/lib/data/ctfs";
import { projects } from "@/lib/data/projects";
import { site as siteInfo } from "@/lib/data/site";

function SectionHeading({
  label,
  href,
  linkLabel,
}: {
  label: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
        {label}
      </h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-[13px] text-fg2 transition-colors hover:text-accent"
        >
          {linkLabel}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        </Link>
      )}
    </div>
  );
}

const selectedExperience = [
  {
    org: "Buffer Sec",
    meta: "Cyber Security Engineer Intern · 2026",
    summary:
      "Manual security assessments across web applications, APIs and Android applications. Focused on access control, authentication and business logic vulnerabilities.",
  },
  {
    org: "CyberEthic",
    meta: "Cyber Security Analyst Intern · 2026",
    summary:
      "Web application testing, vulnerability validation and security reporting.",
  },
  {
    org: "Kerala Police",
    meta: "CyberSecurity Intern · 2026",
    summary:
      "Supported cybercrime investigations through digital evidence documentation, phishing analysis and malware case triage.",
  },
] as const;

export default function Home() {
  const writing = getPublishedPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:grid-cols-[1fr_340px] md:pt-24">
          <div>
            <p
              className="animate-rise font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
              style={{ animationDelay: "0ms" }}
            >
              {siteInfo.role.toUpperCase()}
            </p>
            <h1
              className="animate-rise mt-5 max-w-xl text-4xl font-semibold leading-[1.06] tracking-tight text-fg sm:text-5xl md:text-[3.4rem]"
              style={{ animationDelay: "90ms" }}
            >
              Adil Jaffer Mohamed.
            </h1>
            <p
              className="animate-rise mt-6 max-w-xl text-[16px] font-medium leading-relaxed text-fg"
              style={{ animationDelay: "180ms" }}
            >
              {siteInfo.tagline}
            </p>
            <p
              className="animate-rise mt-3 max-w-lg text-[14px] leading-relaxed text-fg2"
              style={{ animationDelay: "260ms" }}
            >
              {siteInfo.summary}
            </p>
            <div
              className="animate-rise mt-9 flex flex-wrap items-center gap-2.5 sm:gap-4"
              style={{ animationDelay: "340ms" }}
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded border border-fg/25 bg-bg2/70 px-4 py-2.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent sm:px-5"
              >
                View Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </Link>
              <a
                href={siteInfo.links.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded border border-line px-3.5 py-2.5 text-[13px] font-medium text-fg2 transition-colors hover:border-accent/60 hover:text-accent sm:px-4"
              >
                Resume
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </a>
              <Link
                href="/contact"
                className="px-2 py-2.5 text-[13px] font-medium text-fg2 transition-colors hover:text-accent"
              >
                Contact
              </Link>
            </div>
          </div>

          <div
            className="animate-rise hidden md:block"
            style={{ animationDelay: "120ms" }}
          >
            <HeroArt className="ml-auto w-[340px] text-fg2/70 dark:text-muted" />
          </div>
        </div>

        {/* faint grid accent along bottom edge */}
        <div className="bg-grid-faint pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-40" />
      </section>

      {/* Selected projects */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-16">
        <Reveal>
          <SectionHeading
            label="SELECTED PROJECTS"
            href="/projects"
            linkLabel="All case studies"
          />
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {projects.map((project, i) => (
              <div
                key={project.slug}
                className="reveal-item h-full"
                style={{ "--i": i } as CSSProperties}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Selected experience — editorial 3-column strip */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-16">
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fg2">
                SELECTED EXPERIENCE
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">
                Work beyond the lab.
              </h2>
            </div>
            <Link
              href="/experience"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] text-fg2 transition-colors hover:text-accent"
            >
              Full experience
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>

          <div className="reveal-rule h-px w-full bg-line/70" />
          <div className="grid gap-x-10 gap-y-8 pt-7 md:grid-cols-3">
            {selectedExperience.map((item, i) => (
              <div
                key={item.org}
                className="reveal-item flex flex-col"
                style={{ "--i": i } as CSSProperties}
              >
                <h3 className="text-[16px] font-semibold tracking-tight text-fg">
                  {item.org}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-fg2">
                  {item.meta}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-fg2">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Latest writing */}
      {writing.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <Reveal>
            <SectionHeading
              label="LATEST WRITING"
              href="/blog"
              linkLabel="All articles & notes"
            />
            <div>
              {writing.map((post, i) => (
                <div
                  key={post.slug}
                  className="reveal-item"
                  style={{ "--i": i } as CSSProperties}
                >
                  <PostCard post={post} />
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Credentials & Recognition (compact closing band) */}
      <section className="border-y border-line/70 bg-bg2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <Reveal>
            <div className="grid gap-12 md:grid-cols-2">
              <div className="reveal-item" style={{ "--i": 0 } as CSSProperties}>
                <SectionHeading
                  label="CREDENTIALS"
                  href="/experience"
                  linkLabel="Full credentials"
                />
                <div className="reveal-rule h-px w-full bg-line/70" />
                <ul className="flex flex-col">
                  {certifications.slice(0, 3).map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2.5"
                    >
                      <span className="text-[14px] text-fg">{cert.name}</span>
                      <span className="font-mono text-[12px] text-fg2">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2.5">
                    <span className="text-[14px] text-fg2">
                      {siteInfo.education.degree} · RIET
                    </span>
                    <span className="shrink-0 font-mono text-[12px] text-fg2">
                      {siteInfo.education.period}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="reveal-item" style={{ "--i": 1 } as CSSProperties}>
                <SectionHeading
                  label="LEADERSHIP & CTFS"
                  href="/ctfs"
                  linkLabel={`All ${ctfResults.length} CTF results`}
                />
                <div className="reveal-rule h-px w-full bg-line/70" />
                <div className="flex flex-col gap-4 pt-3">
                  <div>
                    <p className="text-[14px] font-medium text-fg">
                      {leadership.title} · {leadership.org}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-fg2">
                      {leadership.summary}
                    </p>
                  </div>
                  <div className="border-t border-line/60 pt-3">
                    <p className="text-[14px] font-medium text-fg">
                      Competitive Security
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-fg2">
                      {ctfResults.length} recorded placements with Team b33tro0t,
                      including{" "}
                      <span className="text-accent">
                        {firstPlaces.length} first-place finishes
                      </span>{" "}
                      across Offenso, SJCET, CEK, UKF, and MBCCET.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
