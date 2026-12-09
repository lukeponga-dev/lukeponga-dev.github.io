import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container>
      <Section className="py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">About</h1>

        <div className="mt-8 space-y-6 leading-relaxed text-slate dark:text-slate">
          <p>
            I'm a backend engineer and AI systems architect based in Hamilton,
            New Zealand. My work centres on building dependable systems — APIs,
            data pipelines, and LLM-integrated applications that behave
            predictably under real-world conditions.
          </p>
          <p>
            My approach is shaped by ISTQB testing discipline: clear
            requirements, structured verification, and a bias toward
            deterministic outcomes. Whether it's a fleet management backend in
            C#/.NET or a Gemini-powered diagnostics tool, I design for
            reliability first.
          </p>
          <p>
            Outside of engineering, I volunteered with the SPCA — work that
            keeps me grounded in the community I build software from.
          </p>
        </div>
      </Section>
    </Container>
  );
}
