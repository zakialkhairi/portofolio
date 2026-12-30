import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StaggerItem } from "@/components/motion/stagger-item";
import { GitHubMark } from "@/components/shell/marks";
import { Section, SubSection } from "@/components/shell/section";
import { labs, type LabItem, type Project, projects, type ProjectStatus } from "@/data/projects";
import { pad } from "@/lib/pad";

const MAX_TAGS = 5;
// Row hover: the title slides 2px and the arrow steps out diagonally.
const SLIDE = "inline-block transition-transform duration-200 ease-spring motion-safe:group-hover:translate-x-0.5";
const NUDGE =
  "transition-[translate,color] duration-200 ease-spring motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  ACTIVE: "Live",
  DEPLOYED: "Deployed",
  COMPLETED: "Completed",
};

export const projectCode = (project: Project) => `PRJ-${pad(projects.indexOf(project) + 1)}`;

export function StatusTag({ status }: { status: ProjectStatus }) {
  return (
    <span className={`tag shrink-0 ${status === "ACTIVE" ? "text-status" : ""}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  // Sits above the stretched title link of its row.
  return (
    <a href={href} aria-label={label} rel="noopener noreferrer" className="icon-btn relative z-10">
      {children}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  const hidden = items.length - MAX_TAGS;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.slice(0, MAX_TAGS).map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
      {hidden > 0 && (
        <li className="tag text-fg-subtle">
          +{hidden}
          <span className="sr-only"> more</span>
        </li>
      )}
    </ul>
  );
}

export function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="divide-y divide-edge">
      {items.map(({ slug, title, year, status, summary, stack, liveUrl, repoUrl }, index) => (
        <StaggerItem
          key={slug}
          index={index}
          className="group relative px-4 py-4 transition-colors duration-150 hover:bg-surface sm:py-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 py-1">
              <h3 className="title-item">
                <Link
                  href={`/projects/${slug}`}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--focus-ring)"
                >
                  <span className={SLIDE}>{title}</span>
                </Link>
              </h3>
              {status && <StatusTag status={status} />}
            </div>
            <div className="flex min-h-8 shrink-0 items-center">
              {liveUrl && (
                <IconLink href={liveUrl} label={`${title}, live site`}>
                  <ArrowUpRight aria-hidden="true" className={`size-4 ${NUDGE}`} strokeWidth={1.75} />
                </IconLink>
              )}
              {repoUrl && (
                <IconLink href={repoUrl} label={`${title}, source on GitHub`}>
                  <GitHubMark className="size-3.5" />
                </IconLink>
              )}
              <span className="meta-mono ml-2">{year}</span>
              <ArrowRight
                aria-hidden="true"
                className={`ml-3 size-4 text-fg-subtle group-hover:text-fg ${NUDGE}`}
                strokeWidth={1.75}
              />
            </div>
          </div>
          <p className="mt-1 mb-3 max-w-[68ch] text-sm leading-relaxed text-pretty text-fg-muted">
            {summary}
          </p>
          <Tags items={stack} />
        </StaggerItem>
      ))}
    </ul>
  );
}

export function LabList({ items }: { items: LabItem[] }) {
  return (
    <ul className="divide-y divide-edge">
      {items.map((lab, index) => (
        <StaggerItem
          key={lab.title}
          index={index}
          className="group px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
        >
          <div className="flex flex-wrap items-baseline gap-x-3">
            <span className="meta-mono">LAB-{pad(labs.indexOf(lab) + 1)}</span>
            <h3 className="text-sm leading-6 font-medium text-fg">
              <span className={SLIDE}>{lab.title}</span>
            </h3>
            <span className="meta-mono max-sm:w-full sm:ml-auto">{lab.period}</span>
          </div>
          <p className="mt-0.5 max-w-[76ch] text-[0.8125rem] leading-5 text-pretty text-fg-muted">
            {lab.summary}
          </p>
          <p className="mt-1 text-xs leading-5 text-fg-subtle">
            {lab.focus} · {lab.stack.join(", ")}
            {lab.repoUrl && (
              <>
                {" · "}
                <a href={lab.repoUrl} rel="noopener noreferrer" className="text-link">
                  Source<span className="sr-only"> of {lab.title}</span>
                </a>
              </>
            )}
          </p>
        </StaggerItem>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  return (
    <>
      <Section id="projects" title="Projects" count={projects.length}>
        <ProjectList items={projects} />
      </Section>
      <SubSection id="labs" title="Labs & systems archive" count={labs.length}>
        <LabList items={labs} />
      </SubSection>
    </>
  );
}
