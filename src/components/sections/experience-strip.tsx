import { certifications, education, experience } from "@/data/projects";

type Entry = { title: string; place: string; period: string; highlights: string[] };

const groups: { heading: string; entries: Entry[] }[] = [
  {
    heading: "Experience",
    entries: experience.map(({ role, organization, ...rest }) => ({
      title: role,
      place: organization,
      ...rest,
    })),
  },
  {
    heading: "Education",
    entries: education.map(({ program, institution, ...rest }) => ({
      title: program,
      place: institution,
      ...rest,
    })),
  },
];

export function ExperienceStrip() {
  return (
    <div className="divide-y divide-edge border-t border-edge">
      {groups.map(({ heading, entries }) => (
        <div key={heading} className="gutter grid gap-4 py-7 md:grid-cols-[9rem_1fr]">
          <h3 className="text-sm leading-6 font-medium text-fg-muted">{heading}</h3>
          <ul className="space-y-7">
            {entries.map(({ title, place, period, highlights }) => (
              <li key={title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h4 className="title-3">{title}</h4>
                  <span className="cad-label">{period}</span>
                </div>
                <p className="mt-1 text-sm text-fg-muted">{place}</p>
                {highlights.length > 0 && (
                  <ul className="prose-muted mt-2.5 list-disc space-y-1 pl-4 marker:text-edge-interactive">
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="gutter grid gap-4 py-7 md:grid-cols-[9rem_1fr]">
        <h3 className="text-sm leading-6 font-medium text-fg-muted">Certifications</h3>
        <ul className="space-y-3">
          {certifications.map(({ name, issuer, year }) => (
            <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-6">
              <span className="text-sm text-fg-secondary md:text-[0.9375rem]">{name}</span>
              <span className="cad-label">
                {issuer}, {year}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
