import { ArrowUpRight } from "lucide-react";
import { FolderLink } from "@/components/explorer/folder-link";
import { TimelineTrack } from "@/components/motion/timeline-track";
import { Section, SubSection } from "@/components/shell/section";
import { certifications, education, experience } from "@/data/projects";
import { about } from "@/data/site-config";

type Entry = { title: string; place: string; period: string | null; highlights: string[] };

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <TimelineTrack>
      <ol className="px-4 py-5">
        {entries.map(({ title, place, period, highlights }) => (
          <li key={title} className="relative ml-1 border-l border-edge pb-6 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[4.5px] z-10 size-2 rounded-full border border-edge-strong bg-bg"
            />
            <div className="flex items-baseline justify-between gap-x-6 max-sm:flex-col">
              <h3 className="title-item">{title}</h3>
              {period && <span className="meta-mono shrink-0">{period}</span>}
            </div>
            <p className="text-sm leading-6 text-fg-muted">{place}</p>
            {highlights.length > 0 && (
              <ul className="mt-2 max-w-[68ch] list-disc space-y-1 pl-4 text-sm leading-relaxed text-fg-muted marker:text-edge-strong">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </TimelineTrack>
  );
}

const [coursework] = about.highlights;

export function ExperienceSection() {
  return (
    <>
      <Section id="experience" title="Experience">
        <Timeline
          entries={experience.map(({ role, organization, ...rest }) => ({
            title: role,
            place: organization,
            ...rest,
          }))}
        />
      </Section>
      <SubSection id="education" title="Education">
        <Timeline
          entries={education.map(({ program, institution, period, highlights }, index) => ({
            title: program,
            place: institution,
            period,
            // The coursework list belongs to the current degree, which comes first.
            highlights:
              index === 0 ? [...highlights, `${coursework.term}: ${coursework.detail}`] : highlights,
          }))}
        />
        {/* The id keeps old links to the former certifications list working. */}
        <p id="certifications" className="border-t border-edge px-4 py-3 text-sm">
          <FolderLink folder="certificates" className="text-link inline-flex items-center gap-1.5">
            View {certifications.length} verified credentials in Certificates folder
            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
          </FolderLink>
        </p>
      </SubSection>
    </>
  );
}
