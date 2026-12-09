import Container from "@/components/Container";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import Badge from "@/components/Badge";
import { featuredProjects } from "@/lib/projects";

const stack = [
  "TypeScript",
  "C# / .NET",
  "Next.js",
  "React",
  "Python",
  "Spring Boot",
  "SQL",
  "Gemini API",
  "Tailwind CSS",
];

export default function Home() {
  return (
    <Container>
      <Section className="py-16 sm:py-24">
        <p className="font-mono text-xs sm:text-sm text-accent uppercase tracking-widest font-semibold">
          Software Engineer · AI Systems Architect
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          Luke Ponga
        </h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate dark:text-slate">
          I build reliable, deterministic systems — from fleet backends in .NET
          to AI-assisted applications powered by Gemini. Based in Hamilton,
          New Zealand.
        </p>
      </Section>

      <Section title="Featured Projects">
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section title="Stack">
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <Badge key={tech} label={tech} />
          ))}
        </div>
      </Section>
    </Container>
  );
}
