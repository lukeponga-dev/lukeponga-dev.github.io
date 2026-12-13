"use client";

import { useMemo, useState } from "react";
import PortfolioProjectCard from "@/components/PortfolioProjectCard";
import { portfolioProjects, type PortfolioCategory } from "@/lib/projects";

const filters = ["All", "Full-Stack & AI", "Mobile & Native", "Systems & Tools"] as const;
type ProjectFilter = typeof filters[number];

export default function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const visibleProjects = useMemo(
    () => activeFilter === "All"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeFilter as PortfolioCategory),
    [activeFilter],
  );

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-pill${activeFilter === filter ? " is-active" : ""}`}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
            <span className="filter-count">
              {filter === "All"
                ? portfolioProjects.length
                : portfolioProjects.filter((project) => project.category === filter).length}
            </span>
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <PortfolioProjectCard key={project.title} project={project} index={portfolioProjects.indexOf(project)} />
        ))}
      </div>
    </>
  );
}
