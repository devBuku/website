import Link from "next/link";
import { FeaturedGrid } from "@/components/featured-grid";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { projects } from "@/content/projects";
import { projectsCopy } from "@/content/projects-copy";
import { KIND_LABEL, STATUS_LABEL } from "@/lib/labels";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: projectsCopy.index.title,
  description: projectsCopy.index.note,
  path: "/projects",
});

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);
  const copy = projectsCopy.index;

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-20 sm:py-24">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {copy.kicker}
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
              {copy.note}
            </p>
          </Reveal>
        </div>
      </header>

      <section
        aria-labelledby="featured-heading"
        className="border-b border-line"
      >
        <div className="mx-auto w-full max-w-[1080px] px-6 py-14 sm:py-20">
          <h2
            id="featured-heading"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            {copy.featuredLabel}
          </h2>
          <div className="mt-8">
            <FeaturedGrid projects={featured} />
          </div>
        </div>
      </section>

      <section aria-labelledby="more-heading">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-14 sm:py-20">
          <h2
            id="more-heading"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            {copy.moreLabel}
          </h2>

          <ul className="mt-8 border-t border-line">
            {more.map((project, index) => (
              <li key={project.slug} className="border-b border-line">
                <Reveal delay={index * 40}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        <span>{KIND_LABEL[project.kind]}</span>
                        <span aria-hidden="true">/</span>
                        <span>{STATUS_LABEL[project.status]}</span>
                        {project.private ? <Tag>Private</Tag> : null}
                      </div>
                      <h3 className="mt-2 font-serif text-xl tracking-tight transition-colors duration-150 ease-out group-hover:text-muted sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">
                        {project.summary}
                      </p>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 ease-out group-hover:text-ink">
                      {copy.caseStudyLabel}
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
