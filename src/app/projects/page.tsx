import type { Metadata } from "next";
import { ProjectsIndex } from "@/components/sections/projects-index";
import { HatchDivider } from "@/components/shell/hatch-divider";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Five flagship projects and four labs by Muhammad Zaki Al Khairi, across full-stack web, systems and IoT, and security and AI.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="-mt-px outline-none">
      <HatchDivider label="INDEX" />
      <div className="mx-auto max-w-3xl">
        <h1 className="display-1 gutter pt-10 pb-3 md:pt-14">Projects</h1>
        <p className="prose-body gutter pb-6">
          Five flagship builds, each with its own detail sheet, and four smaller labs from
          coursework.
        </p>
        <ProjectsIndex />
      </div>
      <HatchDivider />
    </main>
  );
}
