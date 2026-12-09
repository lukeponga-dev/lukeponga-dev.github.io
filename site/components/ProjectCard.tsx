import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="minimal-project">
      <div>
        <h3>{project.title}</h3>
        <ul className="minimal-stack" aria-label="Technologies">
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </div>
      <div>
        <p className="text-slate leading-relaxed">{project.description}</p>
        {project.links?.length ? (
          <div className="work-links">
            {project.links.map(({ label, href }) => (
              <a className="portfolio-text-link" key={href} href={href}>
                {label}<span aria-hidden="true"> ↗</span><span className="sr-only"> for {project.title}</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
