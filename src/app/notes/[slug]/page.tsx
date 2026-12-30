import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackBar, Block, Facts, Pager } from "@/components/shell/detail";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { type EngineeringNote, notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { pad } from "@/lib/pad";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${slug}` },
  };
}

const toPagerItem = (note?: EngineeringNote) =>
  note && { href: `/notes/${note.slug}`, title: note.title };

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const index = notes.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const note = notes[index];
  const related = projects.find((project) => project.slug === note.relatedProjectSlug);

  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <article>
        <BackBar href="/#notes" label="Back to notes" code={`NOTE-${pad(index + 1)}`} />
        <div className="px-4 py-7">
          <h1 className="title-page">{note.title}</h1>
          <p className="body mt-3">{note.summary}</p>
        </div>
        <Facts
          items={[
            { term: "Topic", value: note.topic },
            { term: "Date", value: <span className="font-mono text-xs">{note.publishedAt}</span> },
            {
              term: "Project",
              value: related ? (
                <Link href={`/projects/${related.slug}`} className="text-link">
                  {related.title}
                </Link>
              ) : null,
            },
          ]}
        />
        <PanelSeparator />

        {note.sections.map(({ heading, body }) => (
          <Block key={heading} title={heading}>
            <div className="space-y-4">
              {body.map((paragraph) => (
                <p key={paragraph} className="body">
                  {paragraph}
                </p>
              ))}
            </div>
          </Block>
        ))}
      </article>
      <Pager
        label="Other notes"
        previous={toPagerItem(notes[index - 1])}
        next={toPagerItem(notes[index + 1])}
      />
    </main>
  );
}
