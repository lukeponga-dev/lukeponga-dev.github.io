import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Luke Ponga, a software developer based in Hamilton, Waikato, with diplomas in software and web development.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <Container>
      <PageIntro title="About Luke" lead={<p className="portfolio-lead">Software developer based in Hamilton, New Zealand.</p>} />
      <section className="portfolio-section" aria-labelledby="background-title">
        <h2 id="background-title">Background</h2>
        <div className="mt-6 max-w-2xl space-y-5 leading-relaxed text-slate">
          <p>I’m a software developer in Hamilton, New Zealand. My projects include a controller-first C# media app, an Android tool for estimating resale prices and a map of public traffic cameras.</p>
          <p>I hold diplomas in Software Development and Web Development &amp; Design from ATC Vision College, and I’m an ISTQB Certified Tester at Foundation Level. I like testing the details that make software feel dependable, like whether an Xbox app puts focus back where the viewer left it.</p>
          <p>I’ve also volunteered at the SPCA Op Shop in Hamilton, helping customers and preparing donated items for display.</p>
        </div>
        <div className="portfolio-actions">
          <a className="portfolio-button primary" href="/projects/">Browse my projects</a>
          <a className="portfolio-button" href="/Luke_Ponga_CV.docx" download>Download CV (Word)</a>
        </div>
      </section>
    </Container>
  );
}
