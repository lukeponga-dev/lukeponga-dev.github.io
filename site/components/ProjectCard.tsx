import Link from "next/link";
import Badge from "./Badge";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.link || project.repo;

  const content = (
    <article className="group flex h-full flex-col gap-3 rounded-lg border border-slate/20 p-5 transition-all duration-200 hover:border-accent hover:shadow-md dark:hover:shadow-accent/10">
      <div className="flex items-start justify-between gap-2">
        <h3 className="flex-1 text-lg font-semibold leading-tight group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        {project.link && (
          <span className="flex-shrink-0 text-xs font-mono text-accent opacity-0 group-hover:opacity-100 transition-opacity">
            ↗
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-slate dark:text-slate flex-1">
        {project.description}
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.stack.map((tech) => (
          <Badge key={tech} label={tech} />
        ))}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {content}
      </Link>
    );
  }

  return content;
}
