import { certifications, experience, labs, projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const dynamic = "force-static";

const list = (lines: string[]) => lines.map((line) => `- ${line}`).join("\n");

const body = `# ${siteConfig.name} (${siteConfig.shortName})

> ${siteConfig.description} ${siteConfig.availability}.

## Profile
${list([
  `Location: ${siteConfig.location} (WIB, UTC+7)`,
  "Education: S1 Computer Engineering, Universitas Indonesia (FTUI), expected graduation around August 2027",
  ...experience.map((item) => `${item.role}, ${item.organization} (${item.period})`),
])}

## Links
${list([
  `Portfolio: ${siteConfig.url}`,
  `GitHub: ${siteConfig.social.github}`,
  `LinkedIn: ${siteConfig.social.linkedin}`,
  `Email: ${siteConfig.email}`,
])}

## Flagship projects
${list(
  projects.map(
    (item) =>
      `${item.title} (${siteConfig.url}/projects/${item.slug}): ${item.summary} Stack: ${item.stack.join(", ")}.`,
  ),
)}

## Labs and coursework
${list(labs.map((item) => `${item.title}: ${item.summary}`))}

## Certifications
${list(certifications.map((item) => `${item.name} (${item.issuer}, ${item.year})`))}
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
