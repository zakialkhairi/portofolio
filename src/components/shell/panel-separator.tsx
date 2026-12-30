import { SeparatorMarks } from "@/components/motion/animated-separator";

/** Gap between panels. The only hatch on the site runs through it, from edge to edge of the window. */
export function PanelSeparator() {
  return (
    <div aria-hidden="true" className="screen-line-before screen-line-after h-8 shrink-0">
      {/* Below the column borders. Over them, each stroke would add a brighter dot. */}
      <div className="hatch absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen" />
      <SeparatorMarks />
    </div>
  );
}
