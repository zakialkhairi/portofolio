import type { Metadata } from "next";
import { PixelCatCompanion } from "@/components/motion/pixel-cat-companion";
import { AboutSection } from "@/components/sections/about-section";
import { ArchiveSection } from "@/components/sections/archive-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { GithubContributions } from "@/components/sections/github-contributions";
import { HeroSection } from "@/components/sections/hero-section";
import { NotesSection } from "@/components/sections/notes-section";
import { OverviewSection } from "@/components/sections/overview-section";
import { StackSection } from "@/components/sections/stack-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Also set on the page, so a build without network recovers its GitHub graph within the hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <HeroSection />
      <OverviewSection />
      <AboutSection />
      <GithubContributions />
      <StackSection />
      <ArchiveSection />
      <ExperienceSection />
      <EducationSection />
      <NotesSection />
      <ContactSection />
      <PixelCatCompanion />
    </main>
  );
}
