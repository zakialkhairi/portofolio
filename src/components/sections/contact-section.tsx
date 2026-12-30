import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { contact, siteConfig } from "@/data/site-config";

const links = [
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

/** Closes the home page. Centred on purpose, so it reads as an ending and not as one more panel. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <PanelSeparator />
      <div className="bg-bg">
        <SectionReveal>
          <div className="flex flex-col items-center px-4 py-16 text-center sm:py-20">
            <h2 id="contact-title" className="title-section max-w-[24ch] text-balance">
              {contact.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-balance text-fg-muted">{contact.detail}</p>
            <ul className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-2">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    rel="noopener noreferrer"
                    className="tap group inline-flex items-center justify-center gap-1 text-sm text-fg-secondary decoration-edge-strong underline-offset-4 transition-colors duration-150 hover:text-fg hover:underline"
                  >
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-fg-subtle transition-[translate,color] duration-200 ease-spring group-hover:text-fg motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
