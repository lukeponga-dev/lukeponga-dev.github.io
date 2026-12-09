import type { ReactNode } from "react";

export default function PageIntro({
  title, kicker, lead, children,
}: {
  title: string;
  kicker?: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="minimal-intro" aria-labelledby="page-title">
      {kicker && <p className="portfolio-kicker">{kicker}</p>}
      <h1 id="page-title">{title}</h1>
      {lead}
      {children}
    </section>
  );
}
