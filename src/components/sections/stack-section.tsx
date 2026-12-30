import { StaggerItem } from "@/components/motion/stagger-item";
import { Section } from "@/components/shell/section";
import { stack } from "@/data/projects";

export function StackSection() {
  return (
    <Section id="stack" title="Stack">
      <dl className="space-y-5 px-4 py-5">
        {stack.map(({ name, items }) => (
          <div key={name} className="grid gap-x-4 gap-y-2 sm:grid-cols-[10.5rem_1fr]">
            <dt className="text-xs leading-7 font-medium text-fg-subtle max-sm:leading-5">{name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((item, index) => (
                  <StaggerItem key={item} index={index} className="group">
                    {/* The li keeps still under the pointer, the chip inside it lifts. */}
                    <span className="chip block transition-[translate,color,background-color,border-color] motion-safe:group-hover:-translate-y-px">
                      {item}
                    </span>
                  </StaggerItem>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
