import type { Metadata } from "next";
import Link from "next/link";
import CopyEmailButton from "@/components/CopyEmailButton";
import ProjectGrid from "@/components/ProjectGrid";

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

const proofPoints = [
  { value: "6+", label: "Shipped apps" },
  { value: "ISTQB", label: "CTFL certified" },
  { value: "NZ L6", label: "Software development" },
  { value: "Google Play", label: "& Microsoft Store" },
];

const skillGroups = [
  { name: "Languages", items: ["C#", "TypeScript", "JavaScript", "Kotlin", "Java", "Python", "SQL", "HTML / CSS"] },
  { name: "Frameworks & UI", items: [".NET 10 / MAUI / UWP", "React", "Next.js", "Jetpack Compose", "Tailwind CSS"] },
  { name: "Cloud, Data & AI", items: ["Azure", "Vercel", "Supabase", "Firebase", "PostgreSQL", "SQLite", "Gemini API"] },
  { name: "DevOps & QA", items: ["Git", "Docker", "Linux (Debian)", "ISTQB CTFL", "Agile / Scrum", "REST APIs"] },
];

const credentials = [
  { type: "EDUCATION", title: "NZ Diploma in Software Development", detail: "Level 6 · ATC Vision College, Hamilton" },
  { type: "EDUCATION", title: "NZ Diploma in Web Development & Design", detail: "Level 5 · ATC Vision College, Hamilton" },
  { type: "CERTIFICATION", title: "ISTQB Certified Tester", detail: "Foundation Level (CTFL)" },
  { type: "CERTIFICATION", title: "Microsoft Applied Skills · Azure AI Language", detail: "CodeSignal Generative AI" },
  { type: "APPLIED EXPERIENCE", title: "Founder / Developer", detail: "Development Designs Ltd / Kiwi Cloud" },
  { type: "APPLIED EXPERIENCE", title: "Retail & Inventory Support Volunteer", detail: "SPCA Op Shop Frankton · customer service and operations" },
];

export default function Home() {
  return (
    <>
      <div hidden dangerouslySetInnerHTML={{ __html: "<!--\nTHESIS: Shipped applications are the proof; refuse the generic biography-first portfolio.\nOWN-WORLD: Near-black engineering console, cyan interaction rails, emerald release states, and precise mono labels.\nSTORY: Recruiters scan proof, inspect system flows, verify credentials, and contact Luke.\nFIRST VIEWPORT: An editorial 58/42 split stages the name and outcome against a measured release log, with one continuous proof rail underneath.\nFORM: Pinned Engineering Release Console / asymmetric proof-led layout; the brief specifies composition and staging, so no random seed is used.\n-->" }} />
      <div className="site-container">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-location">HAMILTON, NZ <span aria-hidden="true">•</span> FULL-STACK, MOBILE &amp; UWP DEVELOPER</p>
            <h1 id="hero-title">Software that ships.<br /><span>Systems that work.</span></h1>
            <p className="hero-description">
              Building cross-platform apps, AI integrations, and native streaming tools that ship.
              From .NET 10 and C# to React, TypeScript, Kotlin, Azure, and Vercel — backed by
              ISTQB-certified testing and hands-on IT systems support.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#projects">View shipped projects <span aria-hidden="true">↓</span></Link>
              <CopyEmailButton />
              <a className="hero-email-link" href="mailto:lukeponga9@gmail.com">lukeponga9@gmail.com</a>
            </div>
          </div>
          <aside className="release-panel" aria-label="Selected production releases">
            <div className="release-panel-head">
              <span className="release-panel-label">RECENT RELEASES</span>
              <span className="release-live"><i aria-hidden="true" /> PRODUCTION</span>
            </div>
            <div className="release-entry">
              <span className="release-platform">01 / XBOX + WINDOWS</span>
              <h2>StreamioX <span>↗</span></h2>
              <p>C# <b>·</b> .NET 10 <b>·</b> NativeAOT UWP</p>
              <span className="release-store"><i aria-hidden="true" /> MICROSOFT STORE</span>
            </div>
            <div className="release-entry">
              <span className="release-platform">02 / ANDROID</span>
              <h2>PriceSnap <span>↗</span></h2>
              <p>Kotlin <b>·</b> Vercel Edge <b>·</b> Gemini Flash</p>
              <span className="release-store"><i aria-hidden="true" /> GOOGLE PLAY</span>
            </div>
            <div className="release-panel-foot">
              <span>BUILT FOR REAL DEVICES</span>
              <span>HAMILTON, NZ</span>
            </div>
          </aside>
          <div className="proof-strip" aria-label="Quick qualifications and shipping proof">
            {proofPoints.map((point) => (
              <div className="proof-point" key={point.label}>
                <span className="proof-value">{point.value}</span>
                <span className="proof-label">{point.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="micro-label">SELECTED BUILDS</p>
              <h2 id="projects-title">Shipped work, <span>explained.</span></h2>
            </div>
            <p className="section-summary">Five projects. Their problem, architecture, and outcome — in plain sight.</p>
          </div>
          <ProjectGrid />
        </section>

        <section className="content-section stack-section" id="stack" aria-labelledby="stack-title">
          <div className="section-heading">
            <div>
              <p className="micro-label">TOOLS IN PRODUCTION</p>
              <h2 id="stack-title">Technical <span>matrix.</span></h2>
            </div>
            <p className="section-summary">Grouped by the layer where the work happens. No proficiency bars.</p>
          </div>
          <div className="skill-matrix">
            {skillGroups.map((group, index) => (
              <section className="skill-group" key={group.name} aria-labelledby={`skill-group-${index}`}>
                <h3 id={`skill-group-${index}`}><span>0{index + 1}</span>{group.name}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="content-section credentials-section" id="credentials" aria-labelledby="credentials-title">
          <div className="section-heading">
            <div>
              <p className="micro-label">EDUCATION · CERTIFICATIONS · EXPERIENCE</p>
              <h2 id="credentials-title">Grounded in <span>practice.</span></h2>
            </div>
            <a className="text-link" href="/Luke_Ponga_CV.docx" download>Download CV <span aria-hidden="true">↓</span></a>
          </div>
          <div className="credential-grid">
            {credentials.map((credential) => (
              <article className="credential-item" key={credential.title}>
                <p className="credential-type">{credential.type}</p>
                <h3>{credential.title}</h3>
                <p>{credential.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="micro-label">AVAILABLE FOR ROLES</p>
            <h2 id="contact-title">Let’s build something <span>useful.</span></h2>
            <p>Looking for a Junior Software Developer or IT Specialist in Hamilton / Waikato or remote NZ.</p>
          </div>
          <div className="contact-actions">
            <a className="contact-action contact-email" href="mailto:lukeponga9@gmail.com">lukeponga9@gmail.com <span aria-hidden="true">↗</span></a>
            <a className="contact-action" href="https://github.com/lukeponga-dev" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a className="contact-action" href="https://dev.to/lukepongadev" target="_blank" rel="noreferrer">DEV.to <span aria-hidden="true">↗</span></a>
            <a className="contact-action" href="tel:+64211038077">021 103 8077 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </div>
    </>
  );
}
