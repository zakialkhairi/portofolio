import { PanelSeparator } from "@/components/shell/panel-separator";
import { siteConfig } from "@/data/site-config";

const links = [
  { label: "llms.txt", href: "/llms.txt" },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
];

export function SiteFooter() {
  return (
    <footer>
      <PanelSeparator />
      <div className="screen-line-after flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-bg px-4 py-5">
        <p className="meta">
          <span className="text-fg-muted">{siteConfig.name}</span>
          <span className="max-sm:block sm:before:content-['_·_']">Built with Next.js & Tailwind CSS</span>
        </p>
        <ul className="flex gap-x-5">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} rel="noopener noreferrer" className="meta tap inline-flex items-center transition-colors duration-150 hover:text-fg">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-10" />
    </footer>
  );
}
