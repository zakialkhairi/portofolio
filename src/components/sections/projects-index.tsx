"use client";

import { useState } from "react";
import { LabList, ProjectGrid } from "@/components/sections/projects-section";
import { categories, type Category, labs, projects } from "@/data/projects";
import { pad } from "@/lib/pad";

const filters = ["All", ...categories] as const;

export function ProjectsIndex() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const matches = ({ category }: { category: Category }) => filter === "All" || category === filter;
  const shownProjects = projects.filter(matches);
  const shownLabs = labs.filter(matches);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="gutter flex flex-wrap gap-2 pb-8">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="btn aria-pressed:border-transparent aria-pressed:bg-btn-primary-bg aria-pressed:text-btn-primary-fg"
          >
            {name}
          </button>
        ))}
      </div>

      <h2 className="display-2 gutter pb-5">
        Flagship projects <Count value={shownProjects.length} />
      </h2>
      <ProjectGrid items={shownProjects} />

      <h2 className="display-2 gutter border-t border-edge pt-10 pb-5">
        Labs & systems <Count value={shownLabs.length} />
      </h2>
      {shownLabs.length > 0 ? (
        <LabList items={shownLabs} />
      ) : (
        <p className="prose-muted gutter pb-10">No labs in {filter}. Choose All to see every lab.</p>
      )}
    </>
  );
}

function Count({ value }: { value: number }) {
  return <span className="cad-label ml-2 align-middle">[{pad(value)}]</span>;
}
