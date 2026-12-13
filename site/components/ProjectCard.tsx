import type { PortfolioProject } from "@/lib/projects";
import ArchitectureModal from "@/components/ArchitectureModal";

export default function PortfolioProjectCard({ project, index, total }: { project: PortfolioProject; index: number; total: number }) {
  return (
    <article className={`project-card${index === 0 ? " project-card-featured" : ""}`}>
      <div className="project-card-topline">
        <span className="project-index">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <span className={`project-status${project.published ? " is-published" : ""}`}>
          <span className="status-dot" aria-hidden="true" />
          {project.status}
        </span>
      </div>
      <div className="project-card-body">
        <div className="project-card-title-row">
          <div>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="project-glyph" aria-hidden="true">{project.title.slice(0, 1)}</span>
        </div>
        <dl className="project-facts">
          <div>
            <dt>Overview</dt>
            <dd>{project.description}</dd>
          </div>
        </dl>
        {project.stack.length > 0 && (
          <ul className="stack-tags" aria-label={`${project.title} technology stack`}>
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
      </div>
      <div className="project-card-footer">
        <div className="project-links">
          {project.links.map(({ href, label }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label}<span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </div>
        <ArchitectureModal project={project} />
      </div>
    </article>
  );
}
