import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Security tooling, wireless anomaly detection research, and embedded USB hardware built by Adil Jaffer Mohamed.",
  openGraph: {
    title: "Projects · XCYRAXX",
    description:
      "Security tooling, wireless anomaly detection research, and embedded USB hardware.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        label="PROJECTS"
        title="Security tooling and research."
        lede="Wireless detection research, Burp Suite traffic automation, and embedded USB hardware. Select a project for problem framing, architecture, and source links."
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="flex flex-col">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="reveal-item group relative grid gap-4 border-b border-line/60 py-8 transition-colors duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:-bottom-px before:h-[1.5px] before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-[var(--ease-out)] hover:before:scale-x-100 active:before:scale-x-100 sm:grid-cols-[140px_1fr] sm:gap-8"
                style={{ "--i": i } as CSSProperties}
              >
                <div className="font-mono text-[11px] text-fg2">
                  <span className="block">0{i + 1}</span>
                  <span className="mt-2 block uppercase tracking-[0.14em] text-accent">
                    {project.category}
                  </span>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight text-fg transition-[color,transform] duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5 group-hover:text-accent">
                      {project.title}
                    </h2>
                    <ArrowUpRight
                      className="mt-1 h-5 w-5 shrink-0 text-fg2 transition-[color,transform] duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1.5 group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-fg2 transition-colors duration-300 group-hover:text-fg/85">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line/80 px-2 py-0.5 font-mono text-[11px] text-fg2 transition-colors duration-300 group-hover:border-accent/45 group-hover:text-fg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
