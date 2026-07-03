import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CertificateSection } from "@/components/sections/CertificateSection";
import { ConnectSection } from "@/components/sections/ConnectSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StacksSection } from "@/components/sections/StacksSection";

function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <span />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SectionDivider />
        <StacksSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <EducationSection />
        <SectionDivider />
        <CertificateSection />
        <SectionDivider />
        <ConnectSection />
      </main>
      <Footer />
    </>
  );
}
