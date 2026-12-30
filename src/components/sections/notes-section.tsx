import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { StaggerItem } from "@/components/motion/stagger-item";
import { Section } from "@/components/shell/section";
import { notes } from "@/data/notes";
import { pad } from "@/lib/pad";

const SLIDE =
  "inline-block transition-transform duration-200 ease-spring motion-safe:group-hover:translate-x-0.5";
const NUDGE =
  "transition-[translate,color] duration-200 ease-spring motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5";

export function NotesSection() {
  return (
    <Section id="notes" title="Notes" count={notes.length}>
      <ul className="divide-y divide-edge">
        {notes.map(({ slug, title, topic, publishedAt, summary }, index) => (
          <StaggerItem key={slug} index={index}>
            <Link
              href={`/notes/${slug}`}
              className="group block px-4 py-4 -outline-offset-2 transition-colors duration-150 hover:bg-surface active:bg-surface-elevated sm:py-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs leading-5 text-fg-subtle">
                    <span className="meta-mono">NOTE-{pad(index + 1)}</span>
                    <span>{topic}</span>
                    <span className="font-mono tabular-nums">{publishedAt}</span>
                  </div>
                  <h3 className="title-item mt-1">
                    <span className={SLIDE}>{title}</span>
                  </h3>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className={`mt-1 size-4 shrink-0 text-fg-subtle group-hover:text-fg ${NUDGE}`}
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-pretty text-fg-muted">
                {summary}
              </p>
            </Link>
          </StaggerItem>
        ))}
      </ul>
    </Section>
  );
}
