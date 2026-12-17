import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Putti Apps UX audit",
  description: "Luke Ponga reviews how visitors find a software guide, assess Putti’s work and make a project enquiry.",
  alternates: { canonical: "/projects/putti-ux-audit/" },
};

export default function PuttiAudit() {
  return (
    <Container>
      <PageIntro title="Putti Apps UX audit" lead={<p className="portfolio-lead">Independent review by Luke Ponga · Provisional score 7.5/10</p>} />
      <article className="portfolio-section max-w-2xl space-y-8 leading-relaxed">
        <p>I followed three questions a prospective customer might bring to Putti. Can the agency help with my project? Has it solved a similar problem? How do I start a conversation? The homepage gave clear routes to past work and an enquiry. Finding a specific answer in Guides took more scanning.</p>
        <section>
          <h2>Finding an answer among 26 guides</h2>
          <p>The directory grouped 26 questions into four categories, followed by a separate FAQ. Someone trying to rescue an unfinished project could encounter several detailed answers before finding the right one. I gave guide discoverability 6.5/10, the lowest score in the review.</p>
          <p>I’d put a search field and four category filters above the directory. A visitor could choose Project Rescue, scan question titles and short summaries, then open the full answer. Development costs, AI adoption and unfinished projects are candidates for featured guides.</p>
        </section>
        <section>
          <h2>Helping visitors choose a service</h2>
          <p>The homepage already gives people two useful actions: start a project or see the agency’s work. I’d keep both and organise the service choices beneath them around custom software, AI and automation, and project rescue. Someone with a stalled build could then go straight to rescue support.</p>
          <p>The testimonials establish credibility. Beside each featured project, I’d show the customer’s original problem, the interface Putti delivered and a measurable result where the customer can substantiate one.</p>
        </section>
        <section>
          <h2>Making an enquiry</h2>
          <p>The contact form asks for a name, email, company and project description. I’d identify optional fields and state a response window if the team can reliably meet it. The next test would check whether a visitor can recover from an invalid field and recognise a successful submission.</p>
        </section>
        <section>
          <h2>Evidence and limits</h2>
          <p>The 7.5/10 rating is my judgement of the site’s structure and content. I reviewed the homepage, Guides and Contact pages. Desktop and mobile rendering, accessibility compliance, performance and live form behaviour still need testing. Conversion impact remains unmeasured.</p>
          <p className="mt-4">Pages reviewed: <a className="text-link" href="https://www.puttiapps.com/">Homepage</a> · <a className="text-link" href="https://www.puttiapps.com/guides/">Guides</a> · <a className="text-link" href="https://www.puttiapps.com/contact-us/">Contact</a></p>
        </section>
      </article>
    </Container>
  );
}
