export function PageStub({
  kicker,
  title,
  note,
}: {
  kicker: string;
  title: string;
  note: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-6 py-24 sm:py-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {kicker}
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-xl leading-relaxed text-ink-soft">{note}</p>
    </div>
  );
}
