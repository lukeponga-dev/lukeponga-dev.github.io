import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-12 sm:py-16 ${className}`}>
      {title && (
        <h2 className="font-mono text-xs uppercase tracking-widest text-slate dark:text-slate mb-8 font-semibold">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
