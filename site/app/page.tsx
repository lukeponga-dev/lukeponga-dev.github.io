import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import PageIntro from "@/components/PageIntro";
import { featuredProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Luke Ponga | Software Developer in Hamilton",
    description: "Selected Xbox, Android and web projects by Luke Ponga, a software developer in Hamilton, New Zealand.",
    siteName: "Luke Ponga",
    locale: "en_NZ",
  },
};

export default function Home() {
  return (
    <Container>
      <PageIntro title="Luke Ponga" kicker="Hamilton, New Zealand">
        <p className="minimal-role">Software developer</p>
        <p className="portfolio-lead">I build apps for Xbox, Android and the web, with a focus on C# and .NET.</p>
        <div className="portfolio-actions">
          <Link className="portfolio-button primary" href="/projects/">View projects</Link>
          <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV <span>(Word)</span></a>
        </div>
      </PageIntro>

      <section id="selected-work" className="portfolio-section" aria-labelledby="work-title">
        <div className="portfolio-section-head">
          <h2 id="work-title">Selected work</h2>
          <Link className="portfolio-text-link" href="/projects/">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="minimal-project-list">
          {featuredProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="portfolio-section portfolio-contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>I’m interested in junior and graduate software roles in Waikato.</p>
        </div>
        <Link className="portfolio-text-link" href="/contact/">Contact details <span aria-hidden="true">↗</span></Link>
      </section>
    </Container>
  );
}
