import type { ReactNode } from "react";
import { HatchDivider } from "@/components/shell/hatch-divider";
import { pad } from "@/lib/pad";

type SectionProps = {
  id: string;
  /** Position on the page, shown on the divider as SEC_XX. */
  sheet: number;
  title: string;
  /** Number of entries in the section, shown next to the title. */
  count?: number;
  children: ReactNode;
};

export function Section({ id, sheet, title, count, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <HatchDivider label={`SEC_${pad(sheet)}`} />
      {/* Sections with a count reveal row by row, the rest as one module. */}
      <div className="mx-auto max-w-3xl" data-reveal={count === undefined ? 0 : undefined}>
        <h2 id={`${id}-title`} className="display-2 gutter pt-10 pb-5 md:pt-14 md:pb-6">
          {title}
          {count !== undefined && (
            <span className="cad-label ml-3 align-middle">
              [{pad(count)}]
            </span>
          )}
        </h2>
        {children}
      </div>
    </section>
  );
}
