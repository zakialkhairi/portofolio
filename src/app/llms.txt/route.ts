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
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

const list = (lines: string[]) => lines.map((line) => `- ${line}`).join("\n");

function buildLlmsTxt(): string {
  const siteUrl = getSiteUrl();

  const projectLines = projects.map((item) => {
    const extras: string[] = [];
    if (item.liveUrl) extras.push(`[Live](${item.liveUrl})`);
    if (item.repoUrl) extras.push(`[Source](${item.repoUrl})`);
    const links = extras.length > 0 ? ` ${extras.join(" · ")}.` : "";
    return `[${item.title}](${siteUrl}/projects/${item.slug}): ${item.summary} Stack: ${item.stack.join(", ")}.${links}`;
  });

  const noteLines = notes.map(
    (note) => `[${note.title}](${siteUrl}/notes/${note.slug}): ${note.summary}`,
  );

  const labLines = labs.map((lab) => {
    const title = lab.repoUrl ? `[${lab.title}](${lab.repoUrl})` : lab.title;
    return `${title} (${lab.focus}, ${lab.period}): ${lab.summary} Stack: ${lab.stack.join(", ")}.`;
  });

  const stackLines = stack.map((group) => `${group.name}: ${group.items.join(", ")}`);

  const educationLines = education.map((item) => {
    const extra = item.highlights.length > 0 ? ` ${item.highlights.join(" ")}` : "";
    return `${item.program}, ${item.institution} (${item.period}).${extra}`;
  });

  return `# ${siteConfig.name} (${siteConfig.shortName})

> ${siteConfig.description} ${siteConfig.availability}.

## Profile
${list([
  `Role: ${siteConfig.role}`,
  `Location: ${siteConfig.location} (WIB, UTC+7)`,
  "Institution: Universitas Indonesia, Department of Electrical Engineering, Faculty of Engineering",
  "Focus: Linux systems, computer networks, cybersecurity, embedded hardware, full-stack web development",
  "Looking for: Kerja Praktik (engineering internship) in networking, Linux infrastructure, security, or full-stack engineering, starting July 2027",
  `Expected graduation: ${siteConfig.graduation}`,
  ...experience.map((item) =>
    [item.role, item.organization, item.period].filter(Boolean).join(", "),
  ),
])}

## Site pages
${list([
  `[Portfolio home](${siteUrl}/): Single-page engineering portfolio overview`,
  `[Home in Markdown](${siteUrl}/index.md): Plain Markdown mirror of the homepage`,
  `[Projects index](${siteUrl}/projects): Filterable archive of all flagship projects and labs`,
  `[Curriculum Vitae (PDF)](${siteUrl}${siteConfig.cv}): Downloadable resume`,
])}

## Flagship projects
${list(projectLines)}

## Engineering notes
${list(noteLines)}

## Labs and coursework
${list(labLines)}

## Stack
${list(stackLines)}

## Education
${list(educationLines)}

## Certifications
${list(certifications.map((item) => `${item.name} (${item.issuer}, ${item.date})`))}

## Public contact
${list([
  `[Portfolio](${siteUrl})`,
  `[GitHub](${siteConfig.social.github})`,
  `[LinkedIn](${siteConfig.social.linkedin})`,
  `[Email (${siteConfig.email})](mailto:${siteConfig.email})`,
])}
`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
