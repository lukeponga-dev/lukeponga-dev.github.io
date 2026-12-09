import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects, statusLabels, statusOrder } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Luke Ponga’s Xbox, Android and web projects, including Watch-Stream, PriceSnap and Kiwi Traffic Watch.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <Container>
      <Section className="py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Projects</h1>
        <p className="mt-3 text-slate dark:text-slate">
          Apps you can try, source code you can read, and experiments I’m developing.
        </p>
      </Section>

      {statusOrder.map((status) => {
        const items = projects.filter((p) => p.status === status);
        if (items.length === 0) return null;
        return (
          <Section key={status} title={statusLabels[status]} className="py-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </Section>
        );
      })}
    </Container>
  );
}
