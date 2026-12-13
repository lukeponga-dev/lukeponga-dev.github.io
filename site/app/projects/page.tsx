import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore nine software projects by Luke Ponga across Xbox, Windows, Android, AI and web.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <Container>
      <PageIntro title="Projects" lead={
        <p className="portfolio-lead">Nine projects across native apps, full-stack AI, and practical systems tools.</p>
      } />
      <section className="portfolio-section" aria-label="Filterable project list">
        <ProjectGrid />
      </section>
    </Container>
  );
}
