import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HatchDivider } from "@/components/shell/hatch-divider";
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

function NoteLink({ note, label, code }: { note?: EngineeringNote; label: string; code?: string }) {
  if (!note) return <span className="bg-bg max-md:hidden" />;
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="gutter flex min-h-20 flex-col justify-center gap-1 bg-bg py-4 -outline-offset-2 transition-colors duration-150 hover:bg-surface-hover active:bg-surface-elevated"
    >
      <span className="cad-label">
        {label}, {code}
      </span>
      <span className="text-sm font-medium text-fg underline decoration-edge-interactive underline-offset-4">
        {note.title}
      </span>
    </Link>
  );
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const index = notes.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const note = notes[index];
  const related = projects.find((project) => project.slug === note.relatedProjectSlug);
  const code = `NOTE-${pad(index + 1)}`;

  return (
    <main id="main-content" tabIndex={-1} className="-mt-px outline-none">
      <HatchDivider label={code} />
      <article className="mx-auto max-w-3xl">
        <div className="gutter pt-4 pb-8">
          <Link href="/#notes" className="text-link">
            Back to notes
          </Link>
          <h1 className="display-1 mt-6">{note.title}</h1>
          <p className="prose-body mt-4">{note.summary}</p>
        </div>

        <dl className="flex flex-wrap gap-px border-t border-edge bg-edge">
          <div className="grow basis-36 bg-bg px-4 py-3 first:pl-4 md:px-5 md:first:pl-6 xl:first:pl-8">
            <dt className="cad-label">SHEET</dt>
            <dd className="mt-1 text-sm text-fg-secondary">
              {pad(index + 1)} OF {pad(notes.length)}
            </dd>
          </div>
          <div className="grow basis-36 bg-bg px-4 py-3 md:px-5">
            <dt className="cad-label">TOPIC</dt>
            <dd className="mt-1 text-sm text-fg-secondary">{note.topic}</dd>
          </div>
          <div className="grow basis-36 bg-bg px-4 py-3 md:px-5">
            <dt className="cad-label">DATE</dt>
            <dd className="mt-1 font-mono text-sm text-fg-secondary tabular-nums">{note.publishedAt}</dd>
          </div>
          {related && (
            <div className="grow basis-40 bg-bg px-4 py-3 md:px-5">
              <dt className="cad-label">PROJECT</dt>
              <dd className="mt-1 text-sm">
                <Link
                  href={`/projects/${related.slug}`}
                  className="text-fg underline decoration-edge-interactive underline-offset-4 transition-colors duration-150 hover:decoration-current"
                >
                  {related.title}
                </Link>
              </dd>
            </div>
          )}
        </dl>

        {note.sections.map(({ heading, body }) => (
          <section
            key={heading}
            className="gutter grid gap-4 border-t border-edge py-8 md:grid-cols-[11rem_1fr] md:py-10"
          >
            <h2 className="text-base leading-[1.65] font-medium text-fg">{heading}</h2>
            <div className="min-w-0 space-y-4">
              {body.map((paragraph) => (
                <p key={paragraph} className="prose-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        <nav
          aria-label="Other notes"
          className="grid gap-px border-t border-edge bg-edge md:grid-cols-2"
        >
          <NoteLink
            note={notes[index - 1]}
            label="Previous"
            code={index > 0 ? `NOTE-${pad(index)}` : undefined}
          />
          <NoteLink
            note={notes[index + 1]}
            label="Next"
            code={index + 1 < notes.length ? `NOTE-${pad(index + 2)}` : undefined}
          />
        </nav>
      </article>
      <HatchDivider />
    </main>
  );
}
