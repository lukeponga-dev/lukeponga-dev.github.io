import type { Metadata } from "next";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Luke Ponga about junior and graduate software development roles in Waikato, New Zealand.",
  alternates: { canonical: "/contact/" },
};

const channels = [
  {
    label: "Email",
    value: "lukeponga9@gmail.com",
    href: "mailto:lukeponga9@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/lukeponga-dev",
    href: "https://github.com/lukeponga-dev",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/lukeponga",
    href: "https://www.linkedin.com/in/lukeponga",
  },
];

export default function ContactPage() {
  return (
    <Container>
      <PageIntro title="Contact" lead={
        <p className="portfolio-lead">Open to junior and graduate software development roles in Waikato.</p>
      } />
      <section className="portfolio-section" aria-labelledby="links-title">
        <h2 id="links-title">Get in touch</h2>
        <dl className="minimal-project-list mt-5">
          {channels.map((channel) => (
            <div className="minimal-project items-baseline" key={channel.label}>
              <dt className="font-semibold">{channel.label}</dt>
              <dd className="min-w-0">
                <a className="portfolio-text-link break-all" href={channel.href}>{channel.value}</a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}
