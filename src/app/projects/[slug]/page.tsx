import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudySection } from "@/components/case-study-section";
import { FigureSlot } from "@/components/figure-slot";
import { hasFigure, ProjectFigure } from "@/components/figures";
import { MetricCallout } from "@/components/metric-callout";
import { ProjectLinks } from "@/components/project-links";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { projects } from "@/content/projects";
import { projectsCopy } from "@/content/projects-copy";
import { KIND_LABEL, STATUS_LABEL, TBD } from "@/lib/labels";
import { pageMetadata } from "@/lib/metadata";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Page not found",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  const copy = projectsCopy.caseStudy;
  const hasMetrics = project.metrics.length > 0;

  return (
    <article>
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-12 sm:py-16">
          <Reveal>
            <Link
              href="/projects"
              className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 ease-out hover:text-ink"
            >
              {copy.backLabel}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              <span>{KIND_LABEL[project.kind]}</span>
              <span aria-hidden="true">/</span>
              <span>{STATUS_LABEL[project.status]}</span>
              {project.private ? <Tag>Private</Tag> : null}
            </div>

            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {project.summary}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1080px] px-6">
        <Reveal>
          <div
            className={`grid gap-10 border-b border-line py-10 ${
              hasMetrics ? "lg:grid-cols-12" : ""
            }`}
          >
          <div className={hasMetrics ? "lg:col-span-7" : ""}>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {copy.stackLabel}
            </h2>

            {project.stack.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {TBD}
              </p>
            )}

            <h2 className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {copy.linksLabel}
            </h2>
            <div className="mt-4">
              <ProjectLinks
                project={project}
                privateMessage={copy.privateMessage}
              />
            </div>
          </div>

          {hasMetrics ? (
            <div className="lg:col-span-5">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {copy.metricsLabel}
              </h2>
              <div className="mt-4 grid gap-px border border-line bg-line">
                {project.metrics.map((metric) => (
                  <MetricCallout
                    key={metric.label}
                    project={project.title}
                    metric={metric}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
        </Reveal>

        {project.contribution ? (
          <Reveal>
            <section className="border-b border-line py-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {copy.contributionLabel}
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                {project.contribution}
              </p>
            </section>
          </Reveal>
        ) : null}

        {project.figure && hasFigure(project.figure) ? (
          <Reveal>
            <FigureSlot
              label={project.figure}
              heading={copy.figureLabel}
              status={
                project.status === "planned" ? copy.figurePlanned : undefined
              }
            >
              <ProjectFigure id={project.figure} />
            </FigureSlot>
          </Reveal>
        ) : null}

        <Reveal>
          <CaseStudySection
            index={1}
            title={copy.problemLabel}
            body={project.caseStudy.problem}
          />
        </Reveal>
        <Reveal delay={40}>
          <CaseStudySection
            index={2}
            title={copy.architectureLabel}
            body={project.caseStudy.architecture}
          />
        </Reveal>
        <Reveal delay={80}>
          <CaseStudySection
            index={3}
            title={copy.hardPartLabel}
            body={project.caseStudy.hardPart}
          />
        </Reveal>
        <Reveal delay={120}>
          <CaseStudySection
            index={4}
            title={copy.changesLabel}
            body={project.caseStudy.changes}
          />
        </Reveal>
      </div>

      <div className="mx-auto w-full max-w-[1080px] px-6 pb-16 pt-10">
        <nav
          aria-label="Project navigation"
          className="grid gap-px border border-line bg-line sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group bg-canvas p-6 transition-colors duration-150 ease-out hover:bg-surface"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {copy.previousLabel}
              </span>
              <span className="mt-2 block font-serif text-xl tracking-tight transition-colors duration-150 ease-out group-hover:text-muted">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div className="bg-canvas" aria-hidden="true" />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group bg-canvas p-6 transition-colors duration-150 ease-out hover:bg-surface sm:text-right"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {copy.nextLabel}
              </span>
              <span className="mt-2 block font-serif text-xl tracking-tight transition-colors duration-150 ease-out group-hover:text-muted">
                {next.title}
              </span>
            </Link>
          ) : (
            <div className="bg-canvas" aria-hidden="true" />
          )}
        </nav>
      </div>
    </article>
  );
}
