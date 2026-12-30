import type { Metadata } from "next";
import { ProjectsIndex } from "@/components/sections/projects-index";
import { labs, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `${projects.length} flagship projects and ${labs.length} labs by Muhammad Zaki Al Khairi, across full-stack web, systems and IoT, and security and AI.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <div className="bg-bg px-4 pt-8 pb-5">
        <h1 className="title-page">Projects</h1>
        <p className="body mt-2">
          {projects.length} flagship builds, each with its own page, and {labs.length} smaller labs from coursework.
        </p>
      </div>
      <ProjectsIndex />
    </main>
  );
}
