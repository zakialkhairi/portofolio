import { Section } from "@/components/shell/section";
import { about } from "@/data/site-config";

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <ul className="list-disc space-y-2 py-4 pr-4 pl-9 marker:text-edge-strong">
        {about.map((point) => (
          <li key={point} className="body">
            {point}
          </li>
        ))}
      </ul>
    </Section>
  );
}
