import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { OrnamentArt } from "@/components/geo-art";
import { Reveal } from "@/components/reveal";
import { getProject, projects } from "@/lib/data/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · XCYRAXX`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : undefined;
  const prev = idx > 0 ? projects[idx - 1] : undefined;

  return (
    <article>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto w-full max-w-3xl px-5 pt-10 sm:px-8"
      >
        <ol className="flex items-center gap-2 font-mono text-[11px] text-fg2">
          <li>
            <Link href="/" className="transition-colors hover:text-fg">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/projects" className="transition-colors hover:text-fg">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-fg2">{project.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="relative mx-auto w-full max-w-3xl px-5 pt-8 sm:px-8">
        <OrnamentArt className="pointer-events-none absolute right-0 top-0 hidden h-28 w-28 text-muted opacity-60 md:block" />
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] font-medium leading-relaxed text-fg2">
          {project.tagline}
        </p>

        {project.github && (
          <div className="mt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded border border-line bg-bg2/60 px-4 py-2 font-mono text-[12px] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" strokeWidth={1.6} />
              View source on GitHub
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </a>
          </div>
        )}

        {/* Metrics */}
        <dl className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line/60 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-bg p-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg2">
                {m.label}
              </dt>
              <dd className="mt-1.5 text-lg font-medium text-fg">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 h-px w-full bg-line/70" />
      </header>

      {/* Body */}
      <div className="mx-auto w-full max-w-3xl px-5 pt-10 sm:px-8">
        <Reveal>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            Problem
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-fg">
            {project.problem}
          </p>
        </Reveal>

        <Reveal>
          <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            Approach
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-fg2">
            {project.approach}
          </p>
        </Reveal>

        <Reveal>
          <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            Results &amp; Highlights
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-baseline gap-3 text-[15px] leading-relaxed text-fg2"
              >
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            Contribution
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg2">
            {project.contribution}
          </p>
        </Reveal>

        <Reveal>
          <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-fg2">
            Technology
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-line px-3 py-1.5 font-mono text-[12px] text-fg2"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Prev / next */}
        <div className="mt-16 grid gap-6 border-t border-line/60 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="group block">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg2">
                ← Previous
              </span>
              <span className="mt-2 flex items-center gap-1.5 text-[15px] text-fg2 transition-colors group-hover:text-accent">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group block sm:text-right"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg2">
                Next →
              </span>
              <span className="mt-2 flex items-center gap-1.5 text-[15px] text-fg2 transition-colors group-hover:text-accent sm:justify-end">
                {next.title}
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </article>
  );
}
