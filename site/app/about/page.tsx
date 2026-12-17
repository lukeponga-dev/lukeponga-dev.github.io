import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Luke Ponga, a software developer and IT specialist in Hamilton, New Zealand, with experience across software, QA and technical support.",
  alternates: { canonical: "/about/" },
};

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

export default function AboutPage() {
  return (
    <Container>
      <PageIntro title="About Luke" lead={<p className="portfolio-lead">Software Developer · IT Specialist · Full-Stack Developer</p>} />
      <section className="portfolio-section" aria-labelledby="background-title">
        <h2 id="background-title">Background</h2>
        <div className="mt-6 max-w-2xl space-y-5 leading-relaxed text-slate">
          <p>I’m a software developer and IT specialist based in Hamilton, Waikato. I build full-stack web applications, native Windows and Xbox apps, cloud services and AI-powered tools, with practical experience in application publishing and software testing.</p>
          <p>I specialise in C# and .NET, with SQL for relational data and Azure for cloud development. At Vision College in Hamilton I earned the Level 6 Diploma in Software Development and Level 5 Diploma in Web Development and Design. My ISTQB Foundation Level training informs how I plan functional and regression tests.</p>
          <p>Publishing through Kiwi Cloud has taken me through two store release processes. On Xbox, I work on how focus moves between controls with a gamepad. On Android, I connect camera capture to a pricing API so a shop volunteer can estimate an item’s resale value in NZ dollars.</p>
          <p>As an independent developer with Kiwi Cloud, I take projects from implementation through testing and release. I also volunteered at the SPCA Op Shop in Hamilton, supporting customers, administration, stock processing and point-of-sale troubleshooting.</p>
        </div>
        <div className="mt-8 grid gap-8 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div>
            <h3 className="font-semibold text-white">How I work</h3>
            <p className="mt-3 leading-relaxed text-slate">Practical problem-solving, accountability, self-directed learning, adaptability, attention to detail and calm collaboration.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Areas of interest</h3>
            <p className="mt-3 leading-relaxed text-slate">Software and full-stack development, .NET, application development, QA, IT support, AI integration and cloud support. Outside work: emerging technology, IoT, hiking and photography.</p>
          </div>
        </div>
        <div className="portfolio-actions">
          <a className="portfolio-button primary" href="/projects/">Browse my projects</a>
          <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV (Word)</a>
        </div>
      </section>
        <section className="content-section stack-section" id="stack" aria-labelledby="stack-title">
          <div className="section-heading">
            <div>
              <p className="micro-label">TECHNOLOGIES</p>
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

    </Container>
  );
}
