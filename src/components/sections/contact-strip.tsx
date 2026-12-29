import { siteConfig } from "@/data/site-config";

const channels = [
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "CV (PDF)", href: siteConfig.cv },
];

export function ContactStrip() {
  return (
    <>
      <p className="prose-body gutter pb-6">
        I am looking for an internship (Kerja Praktik) from July 2027. Email is the best way to
        reach me.
      </p>
      <ul className="grid grid-cols-2 gap-px border-t border-edge bg-edge md:grid-cols-4">
        {channels.map(({ label, href }) => (
          <li key={label} className="bg-bg">
            <a
              href={href}
              className="gutter flex min-h-16 items-center text-sm font-medium text-fg underline decoration-edge-interactive underline-offset-4 -outline-offset-2 transition-colors duration-150 hover:bg-surface-hover hover:decoration-current active:bg-surface-elevated"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
