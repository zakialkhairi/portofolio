import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectCode, StatusTag } from "@/components/sections/projects-section";
import { BackBar, Block, Facts, Pager } from "@/components/shell/detail";
import { GitHubMark } from "@/components/shell/marks";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { type Project, projects } from "@/data/projects";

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

const toPagerItem = (project?: Project) =>
  project && { href: `/projects/${project.slug}`, title: project.title };

function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="mt-5 text-[0.8125rem] leading-5 text-fg-secondary">
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 && (
            <ArrowDown aria-hidden="true" className="my-1 ml-3 size-3.5 text-fg-subtle" strokeWidth={1.75} />
          )}
          <span className="block rounded-md border border-edge bg-surface px-3 py-2">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const { title, year, type, status, summary, problem, architecture, liveUrl, repoUrl } = project;

  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <BackBar href="/projects" label="All projects" code={projectCode(project)} />
      <div className="px-4 py-7">
        <h1 className="title-page">{title}</h1>
        <p className="body mt-3">{summary}</p>
        {(liveUrl || repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {liveUrl && (
              <a href={liveUrl} rel="noopener noreferrer" className="btn btn-primary">
                Open live site
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </a>
            )}
            {repoUrl && (
              <a href={repoUrl} rel="noopener noreferrer" className="btn">
                <GitHubMark className="size-4" />
                View source
              </a>
            )}
          </div>
        )}
      </div>
      <Facts
        items={[
          { term: "Type", value: type },
          { term: "Year", value: year },
          { term: "Status", value: status && <StatusTag status={status} /> },
        ]}
      />
      <PanelSeparator />

      <Block title="Problem">
        <p className="body">{problem}</p>
      </Block>

      <Block title="Architecture">
        <p className="body">{architecture.overview}</p>
        <FlowDiagram steps={architecture.flow} />
        <table className="mt-7 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-edge-strong text-xs text-fg-subtle">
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
                  <span className="mt-0.5 block text-[0.8125rem] text-fg-subtle">{component}</span>
                </th>
                <td className="py-3 leading-relaxed text-fg-muted">{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block title="Decisions and trade-offs">
        <ul className="space-y-5">
          {project.decisions.map(({ choice, tradeoff }) => (
            <li key={choice}>
              <h3 className="title-item">{choice}</h3>
              <p className="body mt-1">{tradeoff}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Outcome">
        <p className="body">{project.outcome}</p>
      </Block>

      <Block title="Next steps">
        <ul className="body list-disc space-y-2 pl-4 marker:text-edge-strong">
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

      <Pager
        label="Other projects"
        previous={toPagerItem(projects[index - 1])}
        next={toPagerItem(projects[index + 1])}
      />
    </main>
  );
}
