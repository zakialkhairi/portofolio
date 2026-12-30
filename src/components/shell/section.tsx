import type { ReactNode } from "react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { PanelSeparator } from "@/components/shell/panel-separator";

type SectionProps = {
  id: string;
  title: string;
  /** Number of entries, shown next to the title. */
  count?: number;
  children: ReactNode;
};

function Count({ value }: { value?: number }) {
  return value === undefined ? null : (
    <span className="ml-2 text-xs font-normal tracking-normal text-fg-subtle tabular-nums">{value}</span>
  );
}

export function Section({ id, title, count, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <PanelSeparator />
      <SectionReveal>
        <h2 id={`${id}-title`} className="title-section screen-line-after draw-line px-4 py-2.5">
          {title}
          <Count value={count} />
        </h2>
        {children}
      </SectionReveal>
    </section>
  );
}

/** Quieter panel that follows a Section: its rules stay inside the column. */
export function SubSection({ id, title, count, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <SectionReveal>
        {/* The bottom rule is a pseudo-element, so it can draw in. */}
        <h2
          id={`${id}-title`}
          className="draw-line relative border-y border-edge border-b-transparent bg-surface px-4 py-2 text-sm font-medium text-fg-secondary after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-edge"
        >
          {title}
          <Count value={count} />
        </h2>
        {children}
      </SectionReveal>
    </section>
  );
}
