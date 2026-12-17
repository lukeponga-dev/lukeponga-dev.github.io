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

const selected = ["OpenStream TV", "PriceSnap", "NZ Speed Cameras"];

export default function Home() {
  return (
    <div className="site-container">
      <section className="py-16 md:py-24">
        <p className="micro-label">Hamilton, Aotearoa New Zealand</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">Luke Ponga</h1>
        <p className="mt-4 max-w-2xl text-2xl">Software developer building for Xbox, Android and the web.</p>
        <p className="mt-4 max-w-xl text-slate">I specialise in C# and .NET. I’m available for junior and graduate roles in Waikato and remote across New Zealand.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/projects/">Browse projects</Link><Link className="text-link" href="/about/">My background →</Link></div>
      </section>
      <section id="projects" aria-labelledby="work-title" className="border-t border-white/20 py-10">
        <h2 id="work-title" className="mb-8 text-3xl font-semibold">Selected work</h2>
        <div className="divide-y divide-white/15">
          {selected.map((title) => {
            const project = portfolioProjects.find((item) => item.title === title);
            if (!project) return null;
            return (
              <article key={title} className="grid gap-4 py-7 md:grid-cols-2">
                <div><p className="micro-label">{project.status}</p><h3 className="mt-2 text-3xl">{title}</h3></div>
                <div><p className="leading-relaxed text-slate">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-5">{project.links.map((link) => <a className="text-link" key={link.href} href={link.href} aria-label={title + " — " + link.label}>{link.label} ↗</a>)}</div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="micro-label">AVAILABLE FOR ROLES</p>
            <h2 id="contact-title">Get in touch</h2>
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

  );
}
