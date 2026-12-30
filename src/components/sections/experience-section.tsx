import { ArrowUpRight } from "lucide-react";
import { FolderLink } from "@/components/explorer/folder-link";
import { Entry } from "@/components/shell/entry";
import { Section } from "@/components/shell/section";
import { certifications, experience } from "@/data/projects";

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
      {/* The id keeps old links to the former certifications list working. */}
      <p id="certifications" className="screen-line-before px-4 py-3 text-sm">
        <FolderLink folder="certificates" className="text-link inline-flex items-center gap-1.5">
          View {certifications.length} verified credentials in Certificates folder
          <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
        </FolderLink>
      </p>
    </Section>
  );
}
