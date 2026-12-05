export function FigureSlot({
  label,
  heading,
  pending,
}: {
  label: string;
  heading: string;
  pending: string;
}) {
  return (
    <section className="border-b border-line py-10">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {heading}
        </h2>
        <span className="font-mono text-[11px] tracking-[0.08em] text-muted">
          {label}
        </span>
      </div>

      <div className="mt-4 flex min-h-64 items-center justify-center border border-line bg-surface p-8">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
          {pending}
        </p>
      </div>
    </section>
  );
}
