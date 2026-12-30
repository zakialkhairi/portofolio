"use client";

import { useState } from "react";
import { LabList, ProjectList } from "@/components/sections/projects-section";
import { Section, SubSection } from "@/components/shell/section";
import { categories, type Category, labs, projects } from "@/data/projects";

const filters = ["All", ...categories] as const;

export function ProjectsIndex() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const matches = ({ category }: { category: Category }) => filter === "All" || category === filter;
  const shownProjects = projects.filter(matches);
  const shownLabs = labs.filter(matches);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 bg-bg px-4 pb-6">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="btn border-edge text-fg-muted aria-pressed:border-edge-strong aria-pressed:bg-surface-elevated aria-pressed:text-fg"
          >
            {name}
          </button>
        ))}
      </div>

      <Section id="flagship" title="Flagship projects" count={shownProjects.length}>
        <ProjectList items={shownProjects} />
      </Section>
      <SubSection id="labs" title="Labs & systems archive" count={shownLabs.length}>
        {shownLabs.length > 0 ? (
          <LabList items={shownLabs} />
        ) : (
          <p className="body px-4 py-5">No labs in {filter}. Choose All to see every lab.</p>
        )}
      </SubSection>
    </>
  );
}
