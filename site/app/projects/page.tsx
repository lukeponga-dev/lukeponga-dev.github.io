import type { Metadata } from "next";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { projects, statusLabels, statusOrder } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Luke Ponga’s Xbox, Android and web projects, including Watch-Stream, PriceSnap and Kiwi Traffic Watch.",
  alternates: { canonical: "/projects/" },
};

const groups = statusOrder.map((status) => ({
  status,
  items: projects.filter((project) => project.status === status),
})).filter(({ items }) => items.length > 0);

const groupDescriptions = {
  live: "Open a store listing, try a live site, or read the source.",
  building: "Projects I’m still developing or planning.",
  experiment: "Prototypes and technical explorations.",
  archived: "Earlier work I’m no longer maintaining.",
};

export default function ProjectsPage() {
  return (
    <Container>
      <section className="py-10 sm:py-14" aria-labelledby="project-heading">
        <p className="portfolio-kicker">Luke Ponga / Portfolio</p>
        <h1 id="project-heading" className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-3 max-w-xl text-slate">
          Xbox, Android and web projects, from apps you can try to early prototypes.
        </p>
        <nav aria-label="Project categories" className="portfolio-actions">
          {groups.map(({ status, items }) => (
            <a key={status} href={`#${status}`} className="portfolio-button">
              {statusLabels[status]} <span className="text-slate">({items.length})</span>
            </a>
          ))}
        </nav>
      </section>

      {groups.map(({ status, items }) => (
        <section
          key={status}
          id={status}
          tabIndex={-1}
          aria-labelledby={`${status}-heading`}
          className="portfolio-section"
        >
          <div className="mb-5">
            <h2 id={`${status}-heading`}>{statusLabels[status]}</h2>
            <p className="mt-2 text-slate">{groupDescriptions[status]}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </section>
      ))}
    </Container>
  );
}
