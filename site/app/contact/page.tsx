import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";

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
      <Section className="py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact</h1>
        <p className="mt-3 text-slate dark:text-slate">
          Open to junior and graduate software development roles in Waikato.
        </p>

        <ul className="mt-10 space-y-4">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4"
              >
                <span className="w-20 font-mono text-sm text-slate font-semibold">
                  {channel.label}
                </span>
                <span className="text-accent underline-offset-4 group-hover:underline transition-colors">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </Container>
  );
}
