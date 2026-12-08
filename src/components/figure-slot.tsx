import type { ReactNode } from "react";

export function FigureSlot({
  label,
  heading,
  status,
  children,
}: {
  label: string;
  heading: string;
  status?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-line py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {heading}
        </h2>
        <div className="flex items-center gap-3">
          {status ? (
            <span className="border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
              {status}
            </span>
          ) : null}
          <span className="font-mono text-[11px] tracking-[0.08em] text-muted">
            {label}
          </span>
        </div>
      </div>

      <figure className="mt-4 border border-line bg-surface p-3 sm:p-6">
        <div className="mx-auto w-full max-w-[340px]">{children}</div>
      </figure>
    </section>
  );
}
