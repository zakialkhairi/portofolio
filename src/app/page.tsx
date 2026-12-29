import type { Metadata } from "next";
import { AboutProfile } from "@/components/sections/about-profile";
import { CadGithubHeatmap } from "@/components/sections/cad-github-heatmap";
import { ContactStrip } from "@/components/sections/contact-strip";
import { ExperienceStrip } from "@/components/sections/experience-strip";
import { HeroOverview } from "@/components/sections/hero-overview";
import { NotesPreview } from "@/components/sections/notes-preview";
import { LabList, ProjectGrid } from "@/components/sections/projects-section";
import { StackMatrix } from "@/components/sections/stack-matrix";
import { HatchDivider } from "@/components/shell/hatch-divider";
import { Section } from "@/components/shell/section";
import { notes } from "@/data/notes";
import { labs, projects } from "@/data/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroOverview />
      <Section id="about" sheet={2} title="About">
        <AboutProfile />
      </Section>
      <Section id="github" sheet={3} title="GitHub activity">
        <CadGithubHeatmap />
      </Section>
      <Section id="stack" sheet={4} title="Stack">
        <StackMatrix />
      </Section>
      <Section id="experience" sheet={5} title="Experience and education">
        <ExperienceStrip />
      </Section>
      <Section id="projects" sheet={6} title="Flagship projects" count={projects.length}>
        <ProjectGrid items={projects} />
      </Section>
      <Section id="labs" sheet={7} title="Labs & systems" count={labs.length}>
        <LabList items={labs} />
      </Section>
      <Section id="notes" sheet={8} title="Notes" count={notes.length}>
        <NotesPreview />
      </Section>
      <Section id="contact" sheet={9} title="Contact">
        <ContactStrip />
      </Section>
      <HatchDivider />
    </main>
  );
}
