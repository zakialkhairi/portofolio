import { notes } from "@/data/notes";
import {
  certifications,
  education,
  experience,
  labs,
  projects,
  stack,
} from "@/data/projects";
import { about, contact, siteConfig } from "@/data/site-config";
import { pad } from "@/lib/pad";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

function buildIndexMarkdown(): string {
  const siteUrl = getSiteUrl();

  const stackSection = stack
    .map((group) => `- **${group.name}:** ${group.items.join(", ")}`)
    .join("\n");

  const projectsSection = projects
    .map((project, index) => {
      const meta = [
        `PRJ-${pad(index + 1)}`,
        project.role,
        project.type,
        project.year,
        project.status,
      ]
        .filter(Boolean)
        .join(" · ");

      const links = [
        `[Case study](${siteUrl}/projects/${project.slug})`,
        project.liveUrl ? `[Live site](${project.liveUrl})` : null,
        project.repoUrl ? `[Source](${project.repoUrl})` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return `### ${project.title}

*${meta}*

${project.summary}

- **Context & constraint:** ${project.problem.join(" ")}
- **System architecture:** ${project.architecture.overview}
- **Current status:** ${project.outcome}
- **Stack:** ${project.stack.join(", ")}
- **Links:** ${links}`;
    })
    .join("\n\n");

  const labsSection = labs
    .map((lab, index) => {
      const source = lab.repoUrl ? ` ([Source](${lab.repoUrl}))` : "";
      return `- **LAB-${pad(index + 1)} · ${lab.title}** (${lab.focus}, ${lab.period}): ${lab.summary} Stack: ${lab.stack.join(", ")}.${source}`;
    })
    .join("\n");

  const experienceSection = experience
    .map((item) => {
      const bullets = item.highlights.map((line) => `\n  - ${line}`).join("");
      const place = [item.organization, item.period].filter(Boolean).join(", ");
      return `- **${item.role}** (${place})${bullets}`;
    })
    .join("\n");

  const educationSection = education
    .map((item) => {
      const program = [item.degree, item.field].filter(Boolean).join(", ");
      const lines = [
        ...item.highlights,
        ...(item.coursework.length > 0 ? [`Coursework: ${item.coursework.join(", ")}.`] : []),
      ];
      const bullets = lines.length > 0 ? `\n${lines.map((line) => `  - ${line}`).join("\n")}` : "";
      return `- **${program}** (${item.institution}, ${item.period})${bullets}`;
    })
    .join("\n");

  const certificationSection = certifications
    .map((item) => {
      const label = item.credentialUrl ? `[${item.name}](${item.credentialUrl})` : item.name;
      return `- ${label} (${item.issuer}, ${item.date})`;
    })
    .join("\n");

  const notesSection = notes
    .map(
      (note, index) =>
        `- **NOTE-${pad(index + 1)} · [${note.title}](${siteUrl}/notes/${note.slug})** (${note.topic}, ${note.publishedAt}): ${note.summary}`,
    )
    .join("\n");

  return `# ${siteConfig.name}

> ${siteConfig.description}

- **Role:** ${siteConfig.role}
- **Studies:** ${siteConfig.studies}
- **Status:** ${siteConfig.availability} (${siteConfig.availabilityNote})
- **Location:** ${siteConfig.location} (WIB, UTC+7)
- **Graduation:** ${siteConfig.graduation}
- **Email:** [${siteConfig.email}](mailto:${siteConfig.email})
- **GitHub:** [${siteConfig.social.github}](${siteConfig.social.github})
- **LinkedIn:** [${siteConfig.social.linkedin}](${siteConfig.social.linkedin})
- **CV (PDF):** [${siteUrl}${siteConfig.cv}](${siteUrl}${siteConfig.cv})
- **Agent brief:** [${siteUrl}/llms.txt](${siteUrl}/llms.txt)

## About

${about.paragraphs.join("\n\n")}

${about.highlights.map(({ term, detail }) => `- **${term}:** ${detail}`).join("\n")}

## Stack

${stackSection}

## Flagship projects

${projectsSection}

## Labs & systems archive

${labsSection}

## Experience

${experienceSection}

## Education

${educationSection}

## Certifications

${certificationSection}

## Technical notes

${notesSection}

## Contact

${contact.headline}. ${contact.detail} [${siteConfig.email}](mailto:${siteConfig.email})
`;
}

export function GET() {
  return new Response(buildIndexMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
