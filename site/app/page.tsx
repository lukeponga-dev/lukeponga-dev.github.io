import Link from "next/link";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects } from "@/lib/projects";

const fields = [
  { number: "01", title: "Software development", details: "C# / .NET, TypeScript, React, REST APIs" },
  { number: "02", title: "Applied AI", details: "Photo-led valuations and multimodal research" },
  { number: "03", title: "Software testing", details: "ISTQB Foundation Level, debugging and regression checks" },
];

export default function Home() {
  return (
    <Container>
      <section className="portfolio-hero" aria-labelledby="intro">
        <div>
          <p className="portfolio-kicker"><span aria-hidden="true" /> Hamilton, Waikato, NZ</p>
          <h1 id="intro">Luke Ponga<span>.</span></h1>
          <p className="portfolio-role">Software developer</p>
          <p className="portfolio-lead">I build controller-first apps, tools for working with public data, and AI that helps with specific tasks.</p>
          <div className="portfolio-actions">
            <a className="portfolio-button primary" href="#selected-work">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV <span>(Word)</span></a>
          </div>
        </div>
        <div className="portfolio-plate" aria-hidden="true">
          <p>LP / PORTFOLIO <span>NZ</span></p>
          <svg viewBox="0 0 320 244" fill="none" focusable="false">
            <path d="M160 25 285 93 160 161 35 93 160 25Z" fill="currentColor" fillOpacity=".06"/>
            <path d="M160 25 285 93 160 161 35 93 160 25ZM35 93v49l125 68 125-68V93M160 161v49M75 115v49m41-27v49m88-49v49m41-71v49" stroke="currentColor" strokeOpacity=".55"/>
            <path d="m35 93 125 68 125-68m-209-22 125 68m-82-91 126 68M75 115l126-68m-82 91 126-68M160 25v-9m125 77h17M35 93H18m142 117v16" stroke="currentColor" strokeOpacity=".34"/>
            <path d="m89 93 71-39 71 39-71 39-71-39Z" fill="currentColor" fillOpacity=".19" stroke="currentColor"/>
            <path d="m147 82-16 11 16 11m26-22 16 11-16 11m-8-24-10 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="35" cy="93" r="3" fill="currentColor"/><circle cx="285" cy="93" r="3" fill="currentColor"/><circle cx="160" cy="210" r="3" fill="currentColor"/>
          </svg>
          <p>C# / .NET <span>TYPESCRIPT / AI</span></p>
        </div>
      </section>

      <section id="selected-work" className="portfolio-section" aria-labelledby="work-title">
        <div className="portfolio-section-head">
          <div><p className="portfolio-kicker">01 / Projects</p><h2 id="work-title">Selected work</h2></div>
          <Link className="portfolio-text-link" href="/projects/">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="skills-title">
        <div className="portfolio-section-head">
          <div><p className="portfolio-kicker">02 / Toolkit</p><h2 id="skills-title">How I work</h2></div>
          <a className="portfolio-text-link" href="/ai/">Pragmatic AI portfolio <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="portfolio-fields">
          {fields.map(({ number, title, details }) => (
            <li key={title}><span aria-hidden="true">{number}</span><h3>{title}</h3><p>{details}</p></li>
          ))}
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
