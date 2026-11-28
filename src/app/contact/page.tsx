import type { Metadata } from "next";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { site as siteInfo } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Adil Jaffer Mohamed for entry-level application security, penetration testing, and offensive security roles.",
  openGraph: {
    title: "Contact · XCYRAXX",
    description:
      "Direct email, phone, resume PDF, GitHub, and LinkedIn for Adil Jaffer Mohamed.",
  },
};

const channels = [
  {
    label: "Email",
    value: siteInfo.email,
    href: siteInfo.links.email,
    external: false,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: siteInfo.phone,
    href: siteInfo.links.phone,
    external: false,
    Icon: Phone,
  },
  {
    label: "Resume",
    value: "Adil_Jaffer_Mohamed_Resume.pdf",
    href: siteInfo.links.resume,
    external: true,
    Icon: FileText,
  },
  {
    label: "GitHub",
    value: "github.com/xcyraxx",
    href: siteInfo.links.github,
    external: true,
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/xcyraxx",
    href: siteInfo.links.linkedin,
    external: true,
    Icon: LinkedinIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="CONTACT"
        title="Get in touch."
        lede="Available for entry-level application security, penetration testing, and offensive security roles, as well as technical collaboration."
      />

      <section className="mx-auto w-full max-w-3xl px-5 pb-10 pt-12 sm:px-8">
        <Reveal>
          <ul className="flex flex-col divide-y divide-line/70 border-y border-line/70">
            {channels.map(({ label, value, href, external, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-center gap-4">
                    <Icon
                      className="h-5 w-5 text-fg2 transition-colors group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-fg2">
                        {label}
                      </span>
                      <span className="mt-1 block text-[15px] text-fg transition-colors group-hover:text-accent">
                        {value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-fg2 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-lg text-[14px] leading-relaxed text-fg2">
            Direct email at{" "}
            <a
              href={siteInfo.links.email}
              className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
            >
              {siteInfo.email}
            </a>{" "}
            or phone at{" "}
            <a
              href={siteInfo.links.phone}
              className="text-fg underline decoration-line underline-offset-2 hover:text-accent"
            >
              {siteInfo.phone}
            </a>{" "}
            works best for interviews and security inquiries.
          </p>
        </Reveal>
      </section>
    </>
  );
}
