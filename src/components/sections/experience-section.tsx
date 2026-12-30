import { Entry } from "@/components/shell/entry";
import { Section } from "@/components/shell/section";
import { experience } from "@/data/projects";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ul>
        {experience.map(({ role, organization, period, highlights }) => (
          // Open from the start: the results are what a recruiter scans for.
          <Entry
            key={role}
            icon="work"
            title={role}
            period={period}
            facts={[organization]}
            details={highlights}
            defaultOpen
          />
        ))}
      </ul>
    </Section>
  );
}
