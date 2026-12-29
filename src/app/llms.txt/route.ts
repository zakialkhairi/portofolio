import { siteConfig } from "@/data/site-config";

export const dynamic = "force-static";

// The email is left out until TODO-03 in docs/TODO_LINKS.md is confirmed.
const body = `# ${siteConfig.name} (${siteConfig.shortName})

> ${siteConfig.description}

- Location: ${siteConfig.location} (WIB, UTC+7)
- Portfolio: ${siteConfig.url}
- GitHub: ${siteConfig.social.github}
- LinkedIn: ${siteConfig.social.linkedin}
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
