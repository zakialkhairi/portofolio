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
    const meta = [item.role, String(item.year), item.status].filter(Boolean).join(", ");
    const extras: string[] = [];
    if (item.liveUrl) extras.push(`[Live](${item.liveUrl})`);
    if (item.repoUrl) extras.push(`[Source](${item.repoUrl})`);
    const links = extras.length > 0 ? ` ${extras.join(" · ")}.` : "";
    return `[${item.title}](${siteUrl}/projects/${item.slug}) (${meta}): ${item.summary} Stack: ${item.stack.join(", ")}.${links}`;
  });

  const noteLines = notes.map(
    (note) =>
      `[${note.title}](${siteUrl}/notes/${note.slug}) (${note.topic}, ${note.publishedAt}): ${note.summary}`,
  );

  const labLines = labs.map((lab) => {
    const title = lab.repoUrl ? `[${lab.title}](${lab.repoUrl})` : lab.title;
    return `${title} (${lab.focus}, ${lab.period}): ${lab.summary} Stack: ${lab.stack.join(", ")}.`;
  });

  const stackLines = stack.map((group) => `${group.name}: ${group.items.join(", ")}`);

  const experienceLines = experience.map((item) => {
    const header = [item.role, item.organization, item.period].filter(Boolean).join(", ");
    const detail = item.highlights.length > 0 ? ` ${item.highlights.join(" ")}` : "";
    return `${header}.${detail}`;
  });

  const educationLines = education.map((item) => {
    const program = [item.degree, item.field, item.institution].filter(Boolean).join(", ");
    const parts = [
      ...item.highlights,
      item.coursework.length > 0 ? `Coursework: ${item.coursework.join(", ")}.` : null,
    ].filter(Boolean);
    const extra = parts.length > 0 ? ` ${parts.join(" ")}` : "";
    return `${program} (${item.period}).${extra}`;
  });

  const certificationLines = certifications.map((item) => {
    const label = item.credentialUrl ? `[${item.name}](${item.credentialUrl})` : item.name;
    return `${label} (${item.issuer}, ${item.date})`;
  });

  return `# ${siteConfig.name} (${siteConfig.shortName})

> ${siteConfig.description} ${siteConfig.availability}. ${siteConfig.availabilityNote}.

## Profile
${list([
  `Role: ${siteConfig.role}`,
  `Studies: ${siteConfig.studies}`,
  `Location: ${siteConfig.location} (WIB, UTC+7)`,
  "Institution: Universitas Indonesia, Department of Electrical Engineering, Faculty of Engineering (FTUI)",
  "Focus: Linux systems, computer networks, cybersecurity, embedded hardware, full-stack web development",
  "Internship target: Kerja Praktik (engineering internship) in networking, Linux infrastructure, security, or full-stack engineering starting July 2027",
  `Expected graduation: ${siteConfig.graduation}`,
])}

## Site pages
${list([
  `[Portfolio home](${siteUrl}/): Single-page engineering portfolio overview with interactive projects and certificates explorer`,
  `[Home in Markdown](${siteUrl}/index.md): Plain Markdown mirror of the homepage`,
  `[Projects index](${siteUrl}/projects): Filterable archive of flagship projects and labs`,
  `[Sitemap](${siteUrl}/sitemap.xml): XML index of all public routes`,
  `[Curriculum Vitae (PDF)](${siteUrl}${siteConfig.cv}): Downloadable resume`,
])}

## Flagship projects
${list(projectLines)}

## Technical notes
${list(noteLines)}

## Labs and coursework
${list(labLines)}

## Stack
${list(stackLines)}

## Experience
${list(experienceLines)}

## Education
${list(educationLines)}

## Certifications
${list(certificationLines)}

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
