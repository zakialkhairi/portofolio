import { RotatingAvailability } from "@/components/motion/rotating-availability";
import { SectionReveal } from "@/components/motion/section-reveal";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { siteConfig } from "@/data/site-config";

const links = [
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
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
              <RotatingAvailability />
            </h2>
            <ul className="mt-5 flex flex-col items-center">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    rel="noopener noreferrer"
                    className="tap inline-flex items-center justify-center font-mono text-sm leading-6 tracking-[-0.05em] text-fg-muted decoration-edge-strong underline-offset-4 transition-colors duration-150 hover:text-fg hover:underline"
                  >
                    {label}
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
