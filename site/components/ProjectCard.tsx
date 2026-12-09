import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-2 border-t border-slate/30 pt-4">
      <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-slate">{project.description}</p>
      <ul className="minimal-stack" aria-label="Technologies">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      {project.links?.length ? (
        <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label={project.title + " links"}>
          {project.links.map(({ label, href }) => (
            <li key={href}>
              <a className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold underline underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={href}>
                {label}<span className="sr-only"> for {project.title}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
