import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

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
      <PageIntro title="CV">
        <div className="portfolio-actions">
          <a href="/Luke_Ponga_CV.docx" download className="portfolio-button primary">Download CV (Word)</a>
        </div>
      </PageIntro>

      <section className="portfolio-section" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <dl className="minimal-project-list mt-5">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="minimal-project">
              <dt className="font-semibold">{group}</dt>
              <dd className="text-slate leading-relaxed">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="portfolio-section" aria-labelledby="certifications-title">
        <h2 id="certifications-title">Certifications</h2>
        <ul className="mt-4 space-y-2 text-slate">
          {certifications.map((cert) => <li key={cert}>{cert}</li>)}
        </ul>
      </section>

      <section className="portfolio-section" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <ul className="mt-4 space-y-4">
          {education.map((entry) => (
            <li key={entry.title}>
              <p className="font-semibold">{entry.title}</p>
              <p className="mt-1 text-slate leading-relaxed">{entry.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
