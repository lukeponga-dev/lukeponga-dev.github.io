import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Luke Ponga, a software developer and IT specialist in Hamilton, New Zealand, with experience across software, QA and technical support.",
  alternates: { canonical: "/about/" },
};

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
    </Container>
  );
}
