import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { notesPage } from "@/content/notes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: notesPage.title,
  description: notesPage.note,
  path: "/notes",
});

export default function NotesPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-20 sm:py-24">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {notesPage.kicker}
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">
              {notesPage.title}
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
              {notesPage.note}
            </p>
          </Reveal>
        </div>
      </header>

      <section>
        <div className="mx-auto w-full max-w-[1080px] px-6 py-14 sm:py-20">
          <ol className="border-t border-line">
            {notesPage.topics.map((topic, index) => (
              <li key={topic.slug} className="border-b border-line">
                <Reveal
                  delay={index * 40}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 py-5 sm:grid-cols-[3.5rem_1fr_10rem] sm:items-baseline sm:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] tabular-nums text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                    {topic.title}
                  </h2>
                  <div className="col-start-2 sm:col-start-auto sm:text-right">
                    <Tag>{notesPage.statusLabel}</Tag>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
