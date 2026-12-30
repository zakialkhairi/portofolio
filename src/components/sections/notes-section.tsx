import Link from "next/link";
import { Section } from "@/components/shell/section";
import { notes } from "@/data/notes";

export function NotesSection() {
  return (
    <Section id="notes" title="Notes">
      <ul className="divide-y divide-edge">
        {notes.map(({ slug, title, topic, publishedAt }) => (
          <li key={slug}>
            <Link
              href={`/notes/${slug}`}
              className="flex items-baseline justify-between gap-x-6 px-4 py-3.5 -outline-offset-2 transition-colors duration-150 hover:bg-surface active:bg-surface-elevated max-sm:flex-col"
            >
              <h3 className="title-item">{title}</h3>
              <span className="shrink-0 text-xs leading-5 text-fg-subtle">
                {topic} · <span className="font-mono tabular-nums">{publishedAt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
