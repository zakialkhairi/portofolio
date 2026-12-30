import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectCode, StatusTag } from "@/components/sections/projects-section";
import { BackBar, Block, Facts, Pager } from "@/components/shell/detail";
import { GitHubMark } from "@/components/shell/marks";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { PROJECT_IMAGES } from "@/data/media";
import { notes } from "@/data/notes";
import { type Project, projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";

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
    <ol className="mt-5 text-[0.9375rem] leading-6 text-fg-secondary">
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 && (
            <ArrowDown
              aria-hidden="true"
              className="my-1 ml-3 size-3.5 text-fg-subtle"
              strokeWidth={1.75}
            />
          )}
          <span className="block rounded-md border border-edge-strong bg-surface px-3 py-2">{step}</span>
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
  const { title, role, year, type, status, summary, problem, architecture, stack, liveUrl, repoUrl } =
    project;
  const relatedNote = notes.find((note) => note.relatedProjectSlug === slug);
  const cover = PROJECT_IMAGES[slug];
  // Static .svg imports keep their extension; swapping to .webp or .png drops the label automatically.
  const isPlaceholder = cover?.src.endsWith(".svg") ?? false;
  const siteUrl = getSiteUrl();

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: summary,
    url: `${siteUrl}/projects/${slug}`,
    datePublished: String(year),
    keywords: stack.join(", "),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteUrl,
    },
    ...(liveUrl ? { mainEntityOfPage: liveUrl } : {}),
    ...(repoUrl ? { codeRepository: repoUrl } : {}),
  };

  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BackBar href="/projects" label="All projects" code={projectCode(project)} />
      <div className="bg-bg px-4 py-7">
        <h1 className="title-page">{title}</h1>
        <p className="body mt-3">{summary}</p>
        <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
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
        {cover && (
          <figure className="mt-6">
            <div className="overflow-hidden rounded-md border border-edge-strong bg-surface">
              <Image
                src={cover}
                alt={`${title}${isPlaceholder ? ", placeholder drawing" : " preview"}`}
                sizes="(max-width: 768px) calc(100vw - 2rem), 734px"
                preload
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            {isPlaceholder && (
              <figcaption className="mt-2 text-xs leading-5 text-fg-subtle">
                Placeholder drawing
              </figcaption>
            )}
          </figure>
        )}
      </div>
      <Facts
        items={[
          { term: "Role", value: role },
          { term: "Type", value: type },
          { term: "Year", value: <span className="font-mono text-sm">{year}</span> },
          { term: "Status", value: status && <StatusTag status={status} /> },
          {
            term: "Technical note",
            value: relatedNote ? (
              <Link href={`/notes/${relatedNote.slug}`} className="text-link">
                Read write-up
              </Link>
            ) : null,
          },
        ]}
      />
      <PanelSeparator />

      <Block title="Context & Constraint">
        <div className="space-y-4">
          {problem.map((paragraph) => (
            <p key={paragraph} className="body">
              {paragraph}
            </p>
          ))}
        </div>
      </Block>

      <Block title="System Architecture">
        <p className="body">{architecture.overview}</p>
        <FlowDiagram steps={architecture.flow} />
        <div className="mt-7 overflow-x-auto">
          <table className="w-full text-left text-base">
            <thead>
              <tr className="border-b border-edge-strong text-sm text-fg-subtle">
                <th scope="col" className="w-2/5 py-2 pr-4 font-normal">
                  Layer / Component
                </th>
                <th scope="col" className="py-2 font-normal">
                  Responsibility
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge align-top">
              {architecture.layers.map(({ layer, component, purpose }) => (
                <tr key={layer}>
                  <th scope="row" className="py-3 pr-4 font-normal">
                    <span className="block font-medium text-fg">{layer}</span>
                    <span className="mt-0.5 block font-mono text-[0.8125rem] text-fg-subtle">{component}</span>
                  </th>
                  <td className="py-3 leading-6 text-fg-secondary">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block title="Key Decisions & Trade-offs">
        <ul className="space-y-5">
          {project.decisions.map(({ choice, tradeoff }) => (
            <li key={choice}>
              <h3 className="title-item">{choice}</h3>
              <p className="body mt-1">{tradeoff}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Status & Next Steps">
        <p className="body">{project.outcome}</p>
        <ul className="body mt-4 list-disc space-y-2 pl-4 marker:text-fg-subtle">
          {project.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </Block>

      <Pager
        label="Other projects"
        previousLabel="Previous project"
        nextLabel="Next project"
        previous={toPagerItem(projects[index - 1])}
        next={toPagerItem(projects[index + 1])}
      />
    </main>
  );
}
