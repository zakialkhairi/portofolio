import { SeparatorMarks } from "@/components/motion/animated-separator";

/** Hatched band between panels: the pattern stays in the column, its two rules cross the viewport. */
export function PanelSeparator() {
  return (
    <div aria-hidden="true" className="hatch screen-line-before screen-line-after h-8 shrink-0">
      <SeparatorMarks />
    </div>
  );
}
