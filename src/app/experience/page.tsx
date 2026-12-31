import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import {
  certifications,
  education,
  experience,
  independentResearch,
  skills,
} from "@/lib/data/experience";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "DevSecOps and security experience, certifications, education, and technical skills across web, API, Android, and embedded hardware testing.",
  openGraph: {
    title: "Experience · XCYRAXX",
    description:
      "DevSecOps and security experience, certifications, education, and technical skills of Adil Jaffer Mohamed.",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        label="EXPERIENCE"
        title="Work, certifications, and technical stack."
        lede="DevSecOps engineering, plus internships across application security, web penetration testing, and cybercrime triage, paired with formal certifications and tooling."
      >
        <div className="mt-6">
          <a
            href={site.links.resume}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded border border-line bg-bg2/60 px-4 py-2 font-mono text-[12px] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Download Resume (PDF)
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </a>
        </div>
      </PageIntro>

      {/* Timeline */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <Reveal>
          <ol className="max-w-2xl">
            {experience.map((role, i) => (
              <li
                key={role.company}
                className="reveal-item relative border-l border-line/70 pb-12 pl-8 last:pb-0"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-bg" />
                <span className="font-mono text-[11px] text-fg2">
                  {role.period}
                  {role.location ? ` · ${role.location}` : ""}
                </span>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-fg">
                  {role.title}
                </h2>
                <p className="text-[14px] font-medium text-accent">
                  {role.company}
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-3 text-[14px] leading-relaxed text-fg2"
                    >
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Independent Security Research */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <Reveal>
          <div className="reveal-rule h-px w-full bg-line/70" />
          <div className="pt-10">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
              Independent Security Research
            </h2>
            <ul className="mt-5 flex max-w-3xl flex-col gap-3">
              {independentResearch.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 text-[14px] leading-relaxed text-fg2"
                >
                  <span aria-hidden="true" className="text-accent">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Certifications + Education */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
                Certifications
              </h2>
              <ul className="mt-5 flex flex-col">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3"
                  >
                    <span className="text-[14px] text-fg">{cert.name}</span>
                    <span className="font-mono text-[12px] text-fg2">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
                Education
              </h2>
              <div className="mt-5 border-b border-line/60 pb-3">
                <p className="text-[14px] font-medium leading-relaxed text-fg">
                  {education.degree}
                </p>
                <p className="mt-1 text-[14px] text-fg2">{education.school}</p>
                <p className="mt-1 font-mono text-[12px] text-fg2">
                  {education.place} · {education.period}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Technical Skills */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <Reveal>
          <div className="reveal-rule h-px w-full bg-line/70" />
          <div className="pt-10">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
              Technical Skills
            </h2>
            <dl className="mt-6 flex flex-col gap-6">
              {skills.map((group) => (
                <div
                  key={group.group}
                  className="grid gap-2 border-b border-line/50 pb-5 last:border-none sm:grid-cols-[200px_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-fg2">
                    {group.group}
                  </dt>
                  <dd className="flex flex-wrap gap-x-2 gap-y-1 text-[14px] leading-relaxed text-fg">
                    {group.items.map((item, i) => (
                      <span key={item}>
                        {item}
                        {i < group.items.length - 1 && (
                          <span className="text-fg2"> · </span>
                        )}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </>
  );
}
