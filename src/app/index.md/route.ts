import { notes } from "@/data/notes";
import {
  certifications,
  education,
  experience,
  labs,
  projects,
  stack,
} from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { pad } from "@/lib/pad";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

function buildIndexMarkdown(): string {
  const siteUrl = getSiteUrl();

  const stackSection = stack
    .map((group, index) => `- **${pad(index + 1)} // ${group.name}:** ${group.items.join(", ")}`)
    .join("\n");

  const experienceSection = experience
    .map((item) => {
      const bullets = item.highlights.map((line) => `  - ${line}`).join("\n");
      return `- **${item.role}** (${item.organization}, ${item.period})\n${bullets}`;
    })
    .join("\n");

  const educationSection = education
    .map((item) => {
      const bullets =
        item.highlights.length > 0
          ? `\n${item.highlights.map((line) => `  - ${line}`).join("\n")}`
          : "";
      return `- **${item.program}** (${item.institution}, ${item.period})${bullets}`;
    })
    .join("\n");

  const certificationSection = certifications
    .map((item) => `- ${item.name} (${item.issuer}, ${item.year})`)
    .join("\n");

  const projectsSection = projects
    .map((project, index) => {
      const meta = [
        `PRJ-${pad(index + 1)}`,
        project.category,
        project.year ? String(project.year) : null,
        project.role,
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

- **Context:** ${project.problem}
- **Architecture:** ${project.architecture.overview}
- **Outcome:** ${project.outcome}
- **Stack:** ${project.stack.join(", ")}
- **Links:** ${links}`;
    })
    .join("\n\n");

  const labsSection = labs
    .map((lab, index) => {
      const source = lab.repoUrl ? ` ([Source](${lab.repoUrl}))` : "";
      return `- **LAB-${pad(index + 1)} · ${lab.title}** (${lab.stack.join(", ")}): ${lab.summary}${source}`;
    })
    .join("\n");

  const notesSection = notes
    .map(
      (note, index) =>
        `- **NOTE-${pad(index + 1)} · [${note.title}](${siteUrl}/notes/${note.slug})** (${note.topic}): ${note.summary}`,
    )
    .join("\n");

  return `# ${siteConfig.name}

> ${siteConfig.description}

- **Status:** ${siteConfig.availability}
- **Location:** ${siteConfig.location} (WIB, UTC+7)
- **Graduation:** Expected around August 2027
- **Email:** [${siteConfig.email}](mailto:${siteConfig.email})
- **GitHub:** [${siteConfig.social.github}](${siteConfig.social.github})
- **LinkedIn:** [${siteConfig.social.linkedin}](${siteConfig.social.linkedin})
- **CV (PDF):** [${siteUrl}${siteConfig.cv}](${siteUrl}${siteConfig.cv})
- **Agent brief:** [${siteUrl}/llms.txt](${siteUrl}/llms.txt)

## About

I am a sixth-semester Computer Engineering student at the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). My work spans full-stack web applications, Linux server administration, computer networking, embedded C++ and AVR firmware, and practical network security labs.

Outside classes, I am a teaching assistant (Asisten Dosen) for Advanced Mathematics (Matematika Lanjut) at UI. Before that I ran policy research and discussion forums at IME FTUI.

## Stack

${stackSection}

## Experience

${experienceSection}

## Education

${educationSection}

## Certifications

${certificationSection}

## Flagship projects

${projectsSection}

## Labs & systems

${labsSection}

## Engineering notes

${notesSection}

## Contact

I am looking for an internship (Kerja Praktik) from July 2027. Email is the best way to reach me: [${siteConfig.email}](mailto:${siteConfig.email}).
`;
}

export function GET() {
  return new Response(buildIndexMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
