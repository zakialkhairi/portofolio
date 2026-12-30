import { Entry } from "@/components/shell/entry";
import { Section } from "@/components/shell/section";
import { education } from "@/data/projects";

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ul>
        {education.map(({ institution, period, degree, field, highlights, coursework }) => (
          <Entry
            key={institution}
            icon="study"
            title={institution}
            period={period}
            facts={field ? [degree, field] : [degree]}
            details={highlights}
            chips={coursework}
          />
        ))}
      </ul>
    </Section>
  );
}
