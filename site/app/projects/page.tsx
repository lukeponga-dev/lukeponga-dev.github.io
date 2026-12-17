import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore software projects by Luke Ponga across Xbox, Windows, Android, AI and web.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <Container>
      <PageIntro title="Projects" lead={
        <p className="portfolio-lead">Browse Xbox and Android releases, web applications and applied AI research.</p>
      } />
      <section className="portfolio-section" aria-label="Filterable project list">
        <ProjectGrid />
      </section>
    </Container>
  );
}
