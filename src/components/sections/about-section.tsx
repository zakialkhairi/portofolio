import { Section } from "@/components/shell/section";
import { about } from "@/data/site-config";

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="space-y-3 px-4 py-4">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="body">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
