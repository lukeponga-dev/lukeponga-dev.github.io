interface BadgeProps {
  label: string;
}

export default function Badge({ label }: BadgeProps) {
  return (
    <span className="inline-block rounded border border-slate/30 px-2.5 py-1 font-mono text-xs text-slate dark:text-slate transition-colors hover:border-accent hover:text-accent">
      {label}
    </span>
  );
}
