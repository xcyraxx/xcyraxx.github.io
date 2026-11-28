import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col border-t border-line/70 pt-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.category}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
            {project.title}
          </h3>
        </div>
        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-fg2 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          strokeWidth={1.5}
        />
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-fg2">
        {project.tagline}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-fg2"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
