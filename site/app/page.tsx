import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProjects } from "@/lib/projects";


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

const featuredTitles = ["OpenStream TV", "PriceSnap", "Job Track", "NZ Speed Cameras"];

const skillGroups = [
  { name: "Languages", items: ["C#", "Java", "TypeScript", "JavaScript", "SQL", "Python", "Kotlin"] },
  { name: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Expo", "Jetpack Compose", "Svelte", "Xamarin", "HTML5", "CSS3", "Tailwind CSS"] },
  { name: "Backend & APIs", items: [".NET", "ASP.NET Core", "Node.js", "Express", "REST APIs", "Vercel Edge Functions"] },
  { name: "Desktop & Architecture", items: ["UWP", "WinUI", "XAML", "NativeAOT", ".NET MAUI", "MVVM", "Object-oriented programming", "Client-server architecture"] },
  { name: "Databases", items: ["Microsoft SQL Server", "SQLite", "PostgreSQL", "Firestore", "Supabase"] },
  { name: "Cloud & AI", items: ["Azure", "Google Cloud", "Firebase", "Cloud Run", "Vercel", "Generative AI", "Gemini Flash", "Gemini 3 Pro", "Azure AI", "Genkit", "AI agents", "Automation"] },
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
    organisation: "Kiwi Cloud · Independent development",
    points: [
      "Develop native Windows, Xbox, mobile and web applications.",
      "Design backend services and REST API integrations; build AI-powered applications and automated workflows.",
      "Package, test and submit releases to Google Play and the Microsoft Store.",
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
  {
    title: "Commercial Cleaner",
    organisation: "New Cleanland Ltd · Hamilton",
    dates: "June 2025 – August 2025",
    points: ["Cleaned commercial facilities to workplace health, safety and hygiene standards."],
  },
];

export default function Home() {
  return (
    <>
      <div className="site-container">
        <section className="border-b border-white/15 py-16 md:grid md:grid-cols-[3fr_2fr] md:items-end md:gap-16 md:py-24" aria-labelledby="hero-title">
          <div>
            <p className="micro-label">Hamilton, New Zealand</p>
            <h1 id="hero-title" className="mt-5 text-6xl font-semibold tracking-tighter sm:text-8xl">Luke Ponga<span className="text-emerald-400">.</span></h1>
            <p className="mt-5 text-2xl text-slate">Software developer &amp; IT specialist</p>
          </div>
          <div className="mt-8">
            <p className="max-w-md text-lg leading-relaxed">I build apps for the Xbox controller, the Android camera and the web. I’m looking for junior or graduate roles in Waikato or remote across New Zealand.</p>
            <div className="hero-actions"><Link className="button button-primary" href="#projects">See my work ↓</Link><Link className="text-link" href="/about/">About me</Link></div>
          </div>
        </section>
        <section id="projects" className="py-14" aria-labelledby="projects-title">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="projects-title" className="text-4xl font-semibold tracking-tight">Selected projects</h2>
            <Link className="text-link" href="/projects/">All projects →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {featuredTitles.map((title) => {
              const project = portfolioProjects.find((item) => item.title === title);
              if (!project) return null;
              return (
                <article key={title} className="flex flex-col rounded-xl border border-white/15 bg-white/5 p-6 md:p-8">
                  <p className="micro-label">{project.status}</p>
                  <h3 className="mt-4 text-3xl font-semibold">{title}</h3>
                  <p className="mb-6 mt-3 max-w-lg leading-relaxed text-slate">{project.description}</p>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3">
                    {project.links.map((link) => <a key={link.href} className="text-link" href={link.href} aria-label={title + " — " + link.label}>{link.label} ↗</a>)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section stack-section" id="stack" aria-labelledby="stack-title">
          <div className="section-heading">
            <div>
              <p className="micro-label">TOOLS IN PRODUCTION</p>
              <h2 id="stack-title">Technical skills</h2>
            </div>
            <p className="section-summary">C# and .NET for native apps, TypeScript for the web, and SQL for relational data.</p>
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
              <h2 id="credentials-title">Qualifications and experience</h2>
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
            <p>I’m looking for junior software development, full-stack or IT specialist roles in Hamilton and Waikato, or remote roles across New Zealand.</p>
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
