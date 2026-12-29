import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ExternalLink,
  FlowDiagram,
  projectCode,
  StatusTag,
} from "@/components/sections/projects-section";
import { HatchDivider } from "@/components/shell/hatch-divider";
import { type Project, projects } from "@/data/projects";
import { pad } from "@/lib/pad";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="gutter grid gap-4 border-t border-edge py-8 md:grid-cols-[9rem_1fr] md:py-10">
      <h2 className="text-base leading-[1.65] font-medium text-fg">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function SheetLink({ project, label }: { project?: Project; label: string }) {
  if (!project) return <span className="bg-bg max-md:hidden" />;
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="gutter flex min-h-20 flex-col justify-center gap-1 bg-bg py-4 -outline-offset-2 transition-colors duration-150 hover:bg-surface-hover active:bg-surface-elevated"
    >
      <span className="cad-label">
        {label}, {projectCode(project)}
      </span>
      <span className="text-sm font-medium text-fg underline decoration-edge-interactive underline-offset-4">
        {project.title}
      </span>
    </Link>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const { title, year, type, status, summary, problem, architecture } = project;

  // Facts still open in TODO_LINKS.md are null and leave no empty cell behind.
  const facts = [
    { term: "SHEET", value: `${pad(index + 1)} OF ${pad(projects.length)}` },
    { term: "TYPE", value: type },
    { term: "YEAR", value: year },
    { term: "STATUS", value: status && <StatusTag status={status} /> },
  ].filter(({ value }) => value !== null);

  return (
    <main id="main-content" tabIndex={-1} className="-mt-px outline-none">
      <HatchDivider label={projectCode(project)} />
      <div className="mx-auto max-w-3xl">
        <div className="gutter pt-4 pb-8">
          <Link href="/projects" className="text-link">
            All projects
          </Link>
          <h1 className="display-1 mt-6">{title}</h1>
          <p className="prose-body mt-4">{summary}</p>
          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-4 flex flex-wrap gap-x-6">
              {project.liveUrl && <ExternalLink href={project.liveUrl}>Open live site</ExternalLink>}
              {project.repoUrl && <ExternalLink href={project.repoUrl}>View source</ExternalLink>}
            </div>
          )}
        </div>

        <dl className="flex flex-wrap gap-px border-t border-edge bg-edge">
          {facts.map(({ term, value }) => (
            <div
              key={term}
              className={`grow basis-36 bg-bg px-4 py-3 first:pl-4 md:px-5 md:first:pl-6 xl:first:pl-8 ${term === "TYPE" ? "md:basis-72" : ""}`}
            >
              <dt className="cad-label">{term}</dt>
              <dd className="mt-1 text-sm text-balance text-fg-secondary">{value}</dd>
            </div>
          ))}
        </dl>

        <Block title="Problem">
          <p className="prose-body">{problem}</p>
        </Block>

        <Block title="Architecture">
          <p className="prose-body mb-6">{architecture.overview}</p>
          <FlowDiagram steps={architecture.flow} />
          <table className="mt-8 w-full text-left text-sm">
            <thead>
              <tr className="cad-label border-b border-edge-interactive">
                <th scope="col" className="w-2/5 py-2 pr-4 font-normal">
                  Component
                </th>
                <th scope="col" className="py-2 font-normal">
                  What it does
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge align-top">
              {architecture.layers.map(({ layer, component, purpose }) => (
                <tr key={layer}>
                  <th scope="row" className="py-3 pr-4 font-normal">
                    <span className="block font-medium text-fg">{layer}</span>
                    <span className="mt-0.5 block text-fg-muted">{component}</span>
                  </th>
                  <td className="py-3 leading-[1.6] text-fg-secondary">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Block>

        <Block title="Decisions and trade-offs">
          <ul className="space-y-6">
            {project.decisions.map(({ choice, tradeoff }) => (
              <li key={choice}>
                <h3 className="title-3">{choice}</h3>
                <p className="prose-muted mt-1.5">{tradeoff}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Outcome">
          <p className="prose-body">{project.outcome}</p>
        </Block>

        <Block title="Next steps">
          <ul className="prose-body list-disc space-y-2 pl-4 marker:text-edge-interactive">
            {project.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </Block>

        <Block title="Stack">
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <nav
          aria-label="Other projects"
          className="grid gap-px border-t border-edge bg-edge md:grid-cols-2"
        >
          <SheetLink project={projects[index - 1]} label="Previous" />
          <SheetLink project={projects[index + 1]} label="Next" />
        </nav>
      </div>
      <HatchDivider />
    </main>
  );
}
