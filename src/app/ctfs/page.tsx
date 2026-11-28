import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import {
  offlineResults,
  onlineResults,
  type CtfResult,
} from "@/lib/data/ctfs";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CTFs",
  description:
    "Recorded Capture The Flag competitions and placements with Team b33tro0t across offline and online events.",
  openGraph: {
    title: "CTFs · XCYRAXX",
    description:
      "Recorded Capture The Flag competitions and placements with Team b33tro0t across offline and online events.",
  },
};

function isFirst(place: string) {
  return place.startsWith("1");
}

function CtfTable({
  title,
  results,
}: {
  title: string;
  results: CtfResult[];
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between border-b border-line py-3">
        <h2 className="font-mono text-[12px] uppercase tracking-[0.22em] text-fg">
          {title}
        </h2>
        <span className="font-mono text-[11px] text-fg2">
          {results.length} results
        </span>
      </div>
      <ul className="flex flex-col">
        {results.map((r, i) => (
          <li
            key={`${r.event}-${r.track ?? ""}-${i}`}
            className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3"
          >
            <div className="min-w-0">
              <span className="block text-[14px] text-fg">
                {r.event}
                {r.track && (
                  <span className="text-fg2"> · {r.track}</span>
                )}
              </span>
              {r.organizer && (
                <span className="mt-0.5 block text-[12px] text-fg2">
                  {r.organizer}
                </span>
              )}
            </div>
            <span
              className={cn(
                "shrink-0 font-mono text-[13px]",
                isFirst(r.place)
                  ? "font-medium text-accent"
                  : "text-fg2"
              )}
            >
              {r.place}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CtfsPage() {
  return (
    <>
      <PageIntro
        label="COMPETITIVE SECURITY"
        title="Capture The Flag record."
        lede="Competition placements across web exploitation, API security, reverse engineering, forensics, and OSINT."
      >
        <dl className="mt-6 border-t border-line/60 pt-5">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg2">
              Team
            </dt>
            <dd className="mt-1 text-[14px] text-fg">
              Team b33tro0t{" "}
              <span className="text-fg2">
                · Founding member, RIET academic CTF team
              </span>
            </dd>
          </div>
        </dl>
      </PageIntro>

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            <CtfTable title="Offline" results={offlineResults} />
            <CtfTable title="Online" results={onlineResults} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
