import { TBD } from "@/lib/labels";

export function CaseStudySection({
  index,
  title,
  body,
}: {
  index: number;
  title: string;
  body: string | null;
}) {
  return (
    <section className="grid gap-4 border-b border-line py-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <span className="font-mono text-[11px] tabular-nums text-muted">
          {String(index).padStart(2, "0")}
        </span>
        <h2 className="mt-2 font-serif text-2xl tracking-tight sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="lg:col-span-8">
        {body ? (
          <p className="max-w-2xl leading-relaxed text-ink-soft">{body}</p>
        ) : (
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
            {TBD}
          </p>
        )}
      </div>
    </section>
  );
}
