import { site } from "@/content/site";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-6 py-24 sm:py-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        Portfolio
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        {site.name}
      </h1>
      <p className="mt-6 max-w-xl leading-relaxed text-ink-soft">
        The home page is being rebuilt. Project work, notes and the full
        write-up arrive in the next phases.
      </p>
    </div>
  );
}
