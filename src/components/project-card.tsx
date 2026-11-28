import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col border-t border-line/70 pt-5 transition-colors duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:-top-px before:h-[1.5px] before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-[var(--ease-out)] hover:before:scale-x-100 active:before:scale-x-100"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.category}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg transition-[color,transform] duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5 group-hover:text-accent">
            {project.title}
          </h3>
        </div>
        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-fg2 transition-[color,transform] duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1.5 group-hover:text-accent"
          strokeWidth={1.5}
        />
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-fg2 transition-colors duration-300 group-hover:text-fg/85">
        {project.tagline}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-line/80 px-2 py-0.5 font-mono text-[11px] text-fg2 transition-colors duration-300 group-hover:border-accent/45 group-hover:text-fg"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
