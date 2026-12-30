import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackBar, Block, Facts, Pager } from "@/components/shell/detail";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { type EngineeringNote, notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { pad } from "@/lib/pad";
import { getSiteUrl } from "@/lib/site-url";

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
  const siteUrl = getSiteUrl();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: note.title,
    description: note.summary,
    datePublished: note.publishedAt,
    url: `${siteUrl}/notes/${slug}`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteUrl,
    },
    ...(related ? { about: { "@type": "CreativeWork", name: related.title, url: `${siteUrl}/projects/${related.slug}` } } : {}),
  };

  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <BackBar href="/#notes" label="Back to notes" code={`NOTE-${pad(index + 1)}`} />
        <div className="bg-bg px-4 py-7">
          <h1 className="title-page">{note.title}</h1>
          <p className="body mt-3">{note.summary}</p>
        </div>
        <Facts
          items={[
            { term: "Topic", value: note.topic },
            { term: "Date", value: <span className="font-mono text-sm">{note.publishedAt}</span> },
            {
              term: "Related project",
              value: related ? (
                <Link href={`/projects/${related.slug}`} className="text-link">
                  {related.title}
                </Link>
              ) : null,
            },
          ]}
        />
        <PanelSeparator />

        {note.sections.map(({ heading, body, specs }) => (
          <Block key={heading} title={heading}>
            <div className="space-y-4">
              {body.map((paragraph) => (
                <p key={paragraph} className="body">
                  {paragraph}
                </p>
              ))}
            </div>
            {specs && specs.length > 0 && (
              <dl className="mt-6 divide-y divide-edge rounded-md border border-edge-strong bg-surface text-base">
                {specs.map(({ label, detail }) => (
                  <div key={label} className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="font-mono text-[0.8125rem] leading-6 text-fg-subtle">{label}</dt>
                    <dd className="leading-6 text-fg-secondary">{detail}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Block>
        ))}
      </article>
      <Pager
        label="Other notes"
        previousLabel="Previous note"
        nextLabel="Next note"
        previous={toPagerItem(notes[index - 1])}
        next={toPagerItem(notes[index + 1])}
      />
    </main>
  );
}
