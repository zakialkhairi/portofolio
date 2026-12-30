import type { ReactNode } from "react";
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
      <h2 id={`${id}-title`} className="title-section screen-line-after px-4 py-2.5">
        {title}
        <Count value={count} />
      </h2>
      {children}
    </section>
  );
}

/** Quieter panel that follows a Section: its rules stay inside the column. */
export function SubSection({ id, title, count, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2
        id={`${id}-title`}
        className="border-y border-edge bg-surface px-4 py-2 text-sm font-medium text-fg-secondary"
      >
        {title}
        <Count value={count} />
      </h2>
      {children}
    </section>
  );
}
