import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Section({
  id,
  kicker,
  title,
  note,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto w-full max-w-[1080px] px-6 py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <header className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {kicker}
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
              {title}
            </h2>
          </header>
          <p className="max-w-xl text-sm leading-relaxed text-muted lg:col-span-5 lg:col-start-8 lg:pt-1">
            {note}
          </p>
        </div>

        <Reveal className="mt-10 sm:mt-14">{children}</Reveal>
      </div>
    </section>
  );
}
