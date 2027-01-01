import { ArrowUpRight, Clock, FileText, GraduationCap, type LucideIcon, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { ScrambleText } from "@/components/motion/scramble-text";
import { SectionReveal } from "@/components/motion/section-reveal";
import { CopyEmail } from "@/components/shell/copy-email";
import { LiveClockWib } from "@/components/shell/live-clock-wib";
import { GitHubMark, LinkedInMark } from "@/components/shell/marks";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { siteConfig } from "@/data/site-config";

const links = [
  { label: "GitHub", href: siteConfig.social.github, Icon: GitHubMark },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInMark },
  { label: "CV (PDF)", href: siteConfig.cv, Icon: FileText },
];

function Fact({ term, Icon, children }: { term: string; Icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <dt className="flex size-7 shrink-0 items-center justify-center rounded-md border border-fg-subtle bg-surface text-fg">
        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
        <span className="sr-only">{term}</span>
      </dt>
      <dd className="min-w-0 font-mono text-sm leading-5 tracking-[-0.05em] text-fg">{children}</dd>
    </div>
  );
}

export function OverviewSection() {
  return (
    <section id="overview" aria-label="Overview">
      <PanelSeparator />
      <div className="bg-bg">
        <SectionReveal>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-2.5 px-4 py-4 sm:grid-cols-[3fr_2fr]">
            <Fact term="Studies" Icon={GraduationCap}>
              <ScrambleText
                text={siteConfig.studies}
                startDelay={140}
                duration={780}
                frameInterval={38}
              />
            </Fact>
            <Fact term="Location" Icon={MapPin}>
              {siteConfig.location}
            </Fact>
            <Fact term="Local time" Icon={Clock}>
              <LiveClockWib />
            </Fact>
            <Fact term="Email" Icon={Mail}>
              <CopyEmail email={siteConfig.email} />
            </Fact>
          </dl>
          <ul className="screen-line-before grid divide-edge max-sm:divide-y sm:grid-cols-3 sm:divide-x">
            {links.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 px-4 py-3 text-[0.9375rem] text-fg-secondary -outline-offset-2 transition-colors duration-150 hover:bg-surface hover:text-fg active:bg-surface-elevated"
                >
                  <Icon className="size-4 text-fg" />
                  {label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-3.5 text-fg-subtle transition-colors duration-150 group-hover:text-fg"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>
    </section>
  );
}
