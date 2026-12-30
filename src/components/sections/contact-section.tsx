import { Section } from "@/components/shell/section";
import { siteConfig } from "@/data/site-config";

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <div className="px-4 py-5">
        <p className="body">
          I am looking for an internship (Kerja Praktik) from July 2027. Email is the best way to reach
          me.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={`mailto:${siteConfig.email}`} className="btn btn-primary">
            Write an email
          </a>
          <a href={siteConfig.cv} className="btn">
            Open CV (PDF)
          </a>
        </div>
      </div>
    </Section>
  );
}
