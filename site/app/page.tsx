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
  { name: "Languages", items: ["C#", "Java", "TypeScript", "JavaScript", "SQL"] },
  { name: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Expo", "HTML5", "CSS3", "Tailwind CSS"] },
  { name: "Backend & APIs", items: [".NET", "ASP.NET Core", "Node.js", "Express", "REST APIs"] },
  { name: "Desktop & Architecture", items: ["UWP", "WinUI", "XAML", ".NET MAUI", "MVVM", "Object-oriented programming", "Client-server architecture"] },
  { name: "Databases", items: ["Microsoft SQL Server", "SQLite", "PostgreSQL", "Firestore", "Supabase"] },
  { name: "Cloud & AI", items: ["Azure", "Google Cloud", "Firebase", "Cloud Run", "Vercel", "Generative AI", "Gemini API", "Genkit", "AI agents", "Automation"] },
  { name: "Quality & Delivery", items: ["Git", "GitHub", "Docker", "CI/CD", "Functional testing", "Regression testing", "Debugging", "ISTQB CTFL", "Agile", "Scrum", "SDLC"] },
  { name: "Tools & IT Support", items: ["Visual Studio", "Visual Studio Code", "Hardware and software troubleshooting", "POS systems", "Technical support"] },
];

const education = [
  { level: "NZ DIPLOMA · LEVEL 6", title: "New Zealand Diploma in Software Development", detail: "Vision College, Hamilton", dates: "February 2020 – March 2021" },
  { level: "NZ DIPLOMA · LEVEL 5", title: "New Zealand Diploma in Web Development and Design", detail: "Vision College, Hamilton", dates: "February 2019 – March 2021" },
  { level: "NZ CERTIFICATE · LEVEL 3", title: "New Zealand Certificate in Business (Administration and Technology)", detail: "Vision College, Hamilton", dates: "June 2018 – December 2018" },
  { level: "NZ CERTIFICATE · LEVEL 1", title: "New Zealand Certificate in Foundation Skills", detail: "Vision College, Hamilton", dates: "February 2018 – August 2018" },
  { level: "SECONDARY EDUCATION", title: "NCEA Level 3", detail: "New Zealand", dates: "December 2018" },
];

const certifications = [
  { type: "ISTQB CERTIFICATION", title: "Certified Tester Foundation Level", detail: "International Software Testing Qualifications Board (CTFL)" },
  { type: "MICROSOFT APPLIED SKILLS", title: "Azure AI Language", detail: "Microsoft Applied Skills credential" },
  { type: "GENERATIVE AI", title: "CodeSignal", detail: "Generative AI credential" },
];

const experience = [
  {
    title: "Independent Software Developer",
    organisation: "Kiwi Cloud · Personal Software Projects",
    points: [
      "Develop native Windows, Xbox, mobile and web applications.",
      "Design backend services and REST API integrations; build AI-powered applications and automated workflows.",
      "Manage Microsoft Store packaging and certification submissions.",
      "Implement responsive interfaces and controller navigation; debug, test and optimise software.",
      "Maintain source control, technical documentation and release workflows.",
    ],
  },
  {
    title: "Volunteer Retail & Administration Assistant",
    organisation: "SPCA Op Shop · Hamilton, New Zealand",
    dates: "August 2025 – February 2026",
    points: [
      "Provided customer service and administrative assistance, including POS and hardware troubleshooting.",
      "Maintained donation records and store documentation; processed, priced and merchandised stock.",
      "Organised donated goods and supported efficient daily retail operations.",
    ],
  },
];

export default function Home() {
  return (
    <>
      <div hidden dangerouslySetInnerHTML={{ __html: "<!--\nTHESIS: Shipped applications are the proof; refuse the generic biography-first portfolio.\nOWN-WORLD: Near-black engineering console, cyan interaction rails, emerald release states, and precise mono labels.\n      STORY: Recruiters scan shipped proof, inspect documented implementation details, verify credentials, and contact Luke.\nFIRST VIEWPORT: Name and outcome headline left; release log right; role location, two actions, and four proof points follow.\nFORM: Pinned Experience / bento project showcase; the brief specifies composition and staging, so no random seed is used.\n-->" }} />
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
              <h2>Watch-Stream <span>↗</span></h2>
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
            <p className="section-summary">Nine projects, with published work and documented implementation details clearly distinguished.</p>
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
                <h3 id={`skill-group-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{group.name}</h3>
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
          <h3 className="credentials-subheading">Education</h3>
          <div className="credential-grid">
            {education.map((item) => (
              <article className="credential-item" key={item.title}>
                <p className="credential-type">{item.level}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <p>{item.dates}</p>
              </article>
            ))}
          </div>
          <h3 className="credentials-subheading">Certifications</h3>
          <div className="credential-grid">
            {certifications.map((item) => (
              <article className="credential-item" key={item.title}>
                <p className="credential-type">{item.type}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <h3 className="credentials-subheading">Experience</h3>
          <div className="experience-grid">
            {experience.map((item) => (
              <article className="experience-item" key={item.title}>
                <p className="credential-type">APPLIED EXPERIENCE</p>
                <h3>{item.title}</h3>
                <p className="experience-organisation">{item.organisation}</p>
                {item.dates && <p className="experience-dates">{item.dates}</p>}
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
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
