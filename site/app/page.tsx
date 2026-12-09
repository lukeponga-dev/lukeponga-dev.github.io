import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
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
      <section className="minimal-intro" aria-labelledby="intro">
        <p className="portfolio-kicker">Hamilton, New Zealand</p>
        <h1 id="intro">Luke Ponga</h1>
        <p className="minimal-role">Software developer</p>
        <p className="portfolio-lead">I build apps for Xbox, Android and the web, with a focus on C# and .NET.</p>
        <div className="portfolio-actions">
          <Link className="portfolio-button primary" href="/projects/">View projects</Link>
          <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV <span>(Word)</span></a>
        </div>
      </section>

      <section id="selected-work" className="portfolio-section" aria-labelledby="work-title">
        <div className="portfolio-section-head">
          <h2 id="work-title">Selected work</h2>
          <Link className="portfolio-text-link" href="/projects/">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="minimal-project-list">
          {featuredProjects.map((project) => (
            <article key={project.title} className="minimal-project">
              <div>
                <h3>{project.title}</h3>
                <ul className="minimal-stack" aria-label="Technologies">
                  {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-slate leading-relaxed">{project.description}</p>
                <div className="work-links">
                  {project.links?.map(({ label, href }) => (
                    <a className="portfolio-text-link" key={href} href={href}>{label}<span aria-hidden="true"> ↗</span><span className="sr-only"> for {project.title}</span></a>
                  ))}
                </div>
              </div>
            </article>
          ))}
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
