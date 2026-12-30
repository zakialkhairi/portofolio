import { SeparatorMarks } from "@/components/motion/animated-separator";

/** Gap between panels. It has no background, so the page hatch runs through it from rail to rail. */
export function PanelSeparator() {
  return (
    <div aria-hidden="true" className="screen-line-before screen-line-after h-8 shrink-0">
      <SeparatorMarks />
    </div>
  );
}
