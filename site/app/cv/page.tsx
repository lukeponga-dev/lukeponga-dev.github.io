import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Badge from "@/components/Badge";

export const metadata: Metadata = {
  title: "CV",
  description: "View Luke Ponga’s software development skills and qualifications, and download his one-page Word CV.",
  alternates: { canonical: "/cv/" },
};

const skills = {
  Languages: ["TypeScript", "C#", "Python", "Java", "SQL"],
  Frameworks: ["Next.js", "React", ".NET", "Supabase", "Express.js", "Node.js"],
  AI: ["Gemini API", "LLM Integration", "Geospatial Data"],
  Practices: ["ISTQB Testing", "REST API Design", "CI/CD", "Agile", "Docker"],
};

const certifications = [
  "ISTQB Certified Tester — Foundation Level",
];

const education = [
  {
    title: "Level 6 Software Development Diploma",
    detail: "Focused on architecture and design systems, backend systems, databases, and software testing.",
  },
];

export default function CVPage() {
  return (
    <Container>
      <Section className="py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">CV</h1>
          <a
            href="/Luke_Ponga_CV.docx"
            download
            className="inline-block rounded-lg bg-accent px-4 py-2 font-mono text-sm text-[rgb(var(--portfolio-on-accent))] transition-opacity hover:opacity-90 w-full sm:w-auto text-center"
          >
            Download CV (Word)
          </a>
        </div>
      </Section>

      <Section title="Skills">
        <div className="space-y-6">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="mb-3 font-semibold text-sm uppercase tracking-wide">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Badge key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Certifications">
        <ul className="space-y-2">
          {certifications.map((cert) => (
            <li key={cert} className="text-slate dark:text-slate">
              {cert}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="space-y-4">
          {education.map((entry) => (
            <li key={entry.title}>
              <p className="font-semibold">{entry.title}</p>
              <p className="text-sm text-slate dark:text-slate">{entry.detail}</p>
            </li>
          ))}
        </ul>
      </Section>
    </Container>
  );
}
