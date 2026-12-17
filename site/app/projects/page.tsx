import type { Metadata } from "next";
import Link from "next/link";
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
      <p className="mt-6"><Link className="text-link" href="/projects/putti-ux-audit/">Read my Putti Apps UX audit →</Link></p>
      <section className="portfolio-section" aria-label="Filterable project list">
        <ProjectGrid />
      </section>
    </Container>
  );
}
