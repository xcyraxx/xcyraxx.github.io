import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { leadership } from "@/lib/data/experience";
import { ctfResults, firstPlaces } from "@/lib/data/ctfs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, competitive security record, and community leadership of Adil Jaffer Mohamed.",
  openGraph: {
    title: "About · XCYRAXX",
    description:
      "Background, competitive security record, and community leadership of Adil Jaffer Mohamed.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="ABOUT"
        title="Offensive security, tooling, and community."
        lede="I test web and Android applications, build small tools to speed up repeatable checks, and report issues with clear reproduction steps and fixes."
        art="hero"
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-fg2">
            <p>
              Most of my practical experience comes from testing live web and
              mobile targets during internships, competing in CTFs, and building
              focused tools. I prefer
              reproducible proofs and direct remediation guidance over noisy
              scanner output.
            </p>
            <p className="text-fg">
              My immediate focus is web, API, and Android VAPT. Longer term, I
              am building toward adversary simulation and full-scope offensive
              operations, connecting initial-access findings to credential
              paths, lateral movement, and how defenders detect the chain.
            </p>
          </div>
        </Reveal>

        {/* Competitive Security */}
        <Reveal>
          <div className="mt-16 border-t border-line/70 pt-10">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
              Competitive Security
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fg">
              Founding member of Team b33tro0t, the academic CTF team of
              Rajadhani Institute of Engineering and Technology, competing across{" "}
              {ctfResults.length} recorded offline and online events (
              {firstPlaces.length} first-place finishes) in web exploitation,
              API security, reverse engineering, and forensics.
            </p>
            <Link
              href="/ctfs"
              className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-fg transition-colors hover:text-accent"
            >
              Browse full CTF record
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </Reveal>

        {/* Leadership */}
        <Reveal>
          <div className="mt-16 border-t border-line/70 pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-mono text-[12px] uppercase tracking-[0.24em] text-fg2">
                Leadership
              </h2>
              <span className="font-mono text-[12px] text-fg2">
                {leadership.period}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-medium text-fg">
              {leadership.title} · {leadership.org}
            </h3>
            <ul className="mt-4 flex max-w-2xl flex-col gap-2.5">
              {leadership.points.map((point) => (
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
          </div>
        </Reveal>

        {/* Next step */}
        <Reveal>
          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-line/70 pt-10">
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 rounded border border-line px-5 py-2.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Experience &amp; skills
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
            <Link
              href="/contact"
              className="px-1 py-2.5 text-[13px] font-medium text-fg2 transition-colors hover:text-accent"
            >
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
