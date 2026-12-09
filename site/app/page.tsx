import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import ProjectArt from "@/components/ProjectArt";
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

const art = {
  "Watch-Stream": { kind: "watch", category: "Xbox & Windows" },
  "PriceSnap": { kind: "price", category: "Android app" },
  "Kiwi Traffic Watch": { kind: "traffic", category: "Web map" },
  "Nexus Research": { kind: "research", category: "Hackathon prototype" },
} as const;

export default function Home() {
  return (
    <Container>
      <section className="desk-intro" aria-labelledby="intro">
        <div>
          <p className="portfolio-kicker">Luke Ponga <span aria-hidden="true">/</span> Hamilton, NZ</p>
          <h1 id="intro">Software developer<span>.</span></h1>
        </div>
        <div>
          <p className="portfolio-lead">I build apps for Xbox, Android and the web. My work spans controller navigation, second-hand pricing and maps built with public data.</p>
          <div className="portfolio-actions">
            <a className="portfolio-button primary" href="#selected-work">See selected work <span aria-hidden="true">↓</span></a>
            <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV <span>(Word)</span></a>
          </div>
        </div>
      </section>

      <section id="selected-work" className="portfolio-section" aria-labelledby="work-title">
        <div className="portfolio-section-head">
          <div><p className="portfolio-kicker">01 / Projects</p><h2 id="work-title">Selected work</h2></div>
          <Link className="portfolio-text-link" href="/projects/">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="work-grid">
          {featuredProjects.map((project, index) => {
            const visual = art[project.title as keyof typeof art];
            return (
              <article key={project.title} className={index === 0 ? "work-card work-card--lead" : "work-card"}>
                {visual && <ProjectArt kind={visual.kind} />}
                <div className="work-copy">
                  <p className="portfolio-kicker">{String(index + 1).padStart(2, "0")} / {visual?.category ?? "Project"}</p>
                  <h3>{project.title}</h3>
                  <p className="work-description">{project.description}</p>
                  <ul className="work-stack" aria-label="Technologies">
                    {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  <div className="work-links">
                    {project.links?.map(({ label, href }) => (
                      <a className="portfolio-text-link" key={href} href={href}>{label}<span aria-hidden="true"> ↗</span><span className="sr-only"> for {project.title}</span></a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="skills-title">
        <div className="portfolio-section-head">
          <div><p className="portfolio-kicker">02 / Toolkit</p><h2 id="skills-title">What I work with</h2></div>
          <Link className="portfolio-text-link" href="/about/">About me <span aria-hidden="true">↗</span></Link>
        </div>
        <ul className="portfolio-fields">
          <li><span aria-hidden="true">01</span><h3>Apps &amp; interfaces</h3><p>C#, .NET, XAML, TypeScript and React</p></li>
          <li><span aria-hidden="true">02</span><h3>APIs &amp; data</h3><p>REST APIs, SQL and working with public datasets</p></li>
          <li><span aria-hidden="true">03</span><h3>Software testing</h3><p>ISTQB Foundation Level, debugging and regression checks</p></li>
        </ul>
      </section>

      <section className="portfolio-section portfolio-contact" aria-labelledby="contact-title">
        <div><p className="portfolio-kicker">03 / Contact</p><h2 id="contact-title">Let’s talk.</h2>
          <p>I’m interested in junior and graduate software roles in Waikato.</p>
        </div>
        <div className="portfolio-actions">
          <a className="portfolio-button primary" href="mailto:lukeponga9@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          <a className="portfolio-button" href="https://github.com/lukeponga-dev">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </Container>
  );
}
