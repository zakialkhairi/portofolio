import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CertificateSection } from "@/components/sections/CertificateSection";
import { ConnectSection } from "@/components/sections/ConnectSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StacksSection } from "@/components/sections/StacksSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="layout-container">
        <div className="content-col">
          <HeroSection />
          <StacksSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <CertificateSection />
          <ConnectSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
