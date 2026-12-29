import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { labs, type LabItem, type Project, projects, type ProjectStatus } from "@/data/projects";
import { pad } from "@/lib/pad";

const MAX_TAGS = 4;

export const projectCode = (project: Project) => `PRJ-${pad(projects.indexOf(project) + 1)}`;

export function StatusTag({ status }: { status: ProjectStatus }) {
  return (
    <span className={`cad-label ${status === "COMPLETED" ? "text-fg-muted" : "text-status"}`}>
      {status}
    </span>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-link">
      {children}
      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.65} />
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  const hidden = items.length - MAX_TAGS;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.slice(0, MAX_TAGS).map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
      {hidden > 0 && (
        <li className="chip text-fg-subtle">
          +{hidden}
          <span className="sr-only"> more</span>
        </li>
      )}
    </ul>
  );
}

type CardProps = { project: Project; lead?: boolean; step?: number };

export function ProjectCard({ project, lead = false, step = 0 }: CardProps) {
  const { slug, title, category, status, summary, stack, architecture, liveUrl, repoUrl } = project;

  return (
    <li className={`bg-bg ${lead ? "md:col-span-2 md:grid md:grid-cols-[1fr_17rem]" : "flex"}`}>
      <article className="gutter flex w-full flex-col py-6" data-reveal={step}>
        <div className="cad-label flex flex-wrap gap-x-4">
          <span>{projectCode(project)}</span>
          <span>{category}</span>
          {status && <StatusTag status={status} />}
        </div>
        <h3 className={lead ? "display-2 mt-4" : "title-3 mt-4"}>{title}</h3>
        <p className="prose-muted mt-2 mb-5">{summary}</p>
        <Tags items={stack} />
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
          <Link href={`/projects/${slug}`} className="btn">
            Project details<span className="sr-only">: {title}</span>
          </Link>
          {liveUrl && <ExternalLink href={liveUrl}>Live site</ExternalLink>}
          {repoUrl && <ExternalLink href={repoUrl}>Source</ExternalLink>}
        </div>
      </article>
      {lead && (
        <div className="gutter border-edge py-6 max-md:border-t md:border-l md:px-6">
          <FlowDiagram steps={architecture.flow} />
        </div>
      )}
    </li>
  );
}

export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="font-mono text-[0.8125rem] leading-snug text-fg-secondary">
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 && (
            <svg width="9" height="20" aria-hidden="true" className="ml-4 fill-none stroke-edge-interactive">
              <path d="M4.5 0V19M1 15.5L4.5 19L8 15.5" />
            </svg>
          )}
          <span className="block border border-edge px-3 py-2">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function ProjectGrid({ items }: { items: Project[] }) {
  // An odd count gives the first card the full width, so the grid never leaves a hole.
  const hasLead = items.length % 2 === 1;
  return (
    <ul className="grid gap-px border-t border-edge bg-edge md:grid-cols-2">
      {items.map((project, index) => (
        <ProjectCard key={project.slug} project={project} lead={hasLead && index === 0} step={index % 2} />
      ))}
    </ul>
  );
}

export function LabList({ items }: { items: LabItem[] }) {
  return (
    <ul className="divide-y divide-edge border-t border-edge">
      {items.map((lab, index) => (
        <li key={lab.title} data-reveal={index} className="gutter grid gap-x-6 gap-y-2 py-5 md:grid-cols-[4rem_1fr_10rem]">
          <span className="cad-label leading-6">LAB-{pad(labs.indexOf(lab) + 1)}</span>
          <div>
            <h3 className="title-3">{lab.title}</h3>
            <p className="cad-label mt-1">
              {lab.focus}, {lab.period}
            </p>
            <p className="prose-muted mt-2">{lab.summary}</p>
            {lab.repoUrl && <ExternalLink href={lab.repoUrl}>Source</ExternalLink>}
          </div>
          <span className="cad-label leading-6 md:text-right">{lab.stack.join(", ")}</span>
        </li>
      ))}
    </ul>
  );
}
