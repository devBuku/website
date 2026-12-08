import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { FeaturedGrid } from "@/components/featured-grid";
import { MetricCallout } from "@/components/metric-callout";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Tag } from "@/components/tag";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import type { SkillArea } from "@/content/schema";
import { skillAreas } from "@/content/skills";
import { site } from "@/content/site";
import { SKILL_STATUS_LABEL, TBD } from "@/lib/labels";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const [addressLocality, addressCountry] = site.location.split(", ");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  description: about.intro,
  address: {
    "@type": "PostalAddress",
    addressLocality,
    addressCountry,
  },
  ...(site.email.status === "live"
    ? { email: site.email.href.replace(/^mailto:/, "") }
    : {}),
  ...(site.github.status === "live" ? { sameAs: [site.github.href] } : {}),
  knowsAbout: skillAreas.map((area) => area.title),
};

const featuredProjects = projects.filter((project) => project.featured);
const homeAreas = skillAreas.filter((area) => area.onHome);

const metrics = featuredProjects.flatMap((project) =>
  project.metrics.map((metric) => ({ project: project.title, metric })),
);

function areaStatus(area: SkillArea): "using" | "learning" | null {
  if (area.skills.some((skill) => skill.status === "using")) {
    return "using";
  }

  if (area.skills.some((skill) => skill.status === "learning")) {
    return "learning";
  }

  return null;
}

function emailAddress(): string {
  return site.email.status === "live"
    ? site.email.href.replace(/^mailto:/, "")
    : TBD;
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="mx-auto w-full max-w-[1080px] px-6 pb-20 pt-20 sm:pb-28 sm:pt-28">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {home.hero.kicker}
          </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="font-serif text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.95] tracking-[-0.03em] lg:col-span-8">
            {site.name}
          </h1>

          <div className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              {home.hero.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/projects">
                {home.hero.primaryAction}
              </ActionLink>
              {site.resume.status === "live" ? (
                <ActionLink href={site.resume.href} variant="outline">
                  {home.hero.secondaryAction}
                </ActionLink>
              ) : (
                <span className="inline-flex h-11 items-center border border-line px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {home.hero.secondaryAction} {TBD}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          <span>{site.location}</span>
          {site.github.status === "live" ? (
            <a
              href={site.github.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 ease-out hover:text-ink"
            >
              {home.contact.githubLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
        </Reveal>
      </section>

      <Section
        id="work"
        kicker={home.work.kicker}
        title={home.work.title}
        note={home.work.note}
      >
        <ol className="border-t border-line">
          {homeAreas.map((area, index) => {
            const status = areaStatus(area);

            return (
              <li
                key={area.slug}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-3 border-b border-line py-6 sm:grid-cols-[4rem_1fr_8rem] sm:items-baseline"
              >
                <span className="font-mono text-[11px] tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-medium text-ink sm:text-lg">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
                <div className="col-start-2 sm:col-start-auto sm:text-right">
                  <Tag>
                    {status ? SKILL_STATUS_LABEL[status] : TBD}
                  </Tag>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section
        id="projects"
        kicker={home.projects.kicker}
        title={home.projects.title}
        note={home.projects.note}
      >
        <div className="mt-10 sm:mt-14">
          <FeaturedGrid projects={featuredProjects} />
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/projects"
            className="border-b border-line pb-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 ease-out hover:border-ink hover:text-ink"
          >
            {home.projects.moreLabel}
          </Link>
        </div>
      </Section>

      <Section
        id="metrics"
        kicker={home.metrics.kicker}
        title={home.metrics.title}
        note={home.metrics.note}
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map(({ project, metric }, index) => (
            <Reveal
              key={`${project}-${metric.label}`}
              delay={index * 40}
              className="h-full"
            >
              <MetricCallout project={project} metric={metric} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        kicker={home.contact.kicker}
        title={home.contact.title}
        note={home.contact.note}
      >
        <div className="flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between">
          {site.email.status === "live" ? (
            <a
              href={site.email.href}
              className="break-all font-serif text-lg leading-snug tracking-tight text-ink transition-colors duration-150 ease-out hover:text-muted sm:break-normal sm:text-3xl"
            >
              {emailAddress()}
            </a>
          ) : (
            <p className="font-mono text-sm uppercase tracking-[0.08em] text-muted">
              Email {TBD}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {site.github.status === "live" ? (
              <ActionLink
                href={site.github.href}
                variant="outline"
                external
              >
                {home.contact.githubLabel}
              </ActionLink>
            ) : null}
            {site.resume.status === "live" ? (
              <ActionLink href={site.resume.href} variant="outline">
                {home.contact.resumeLabel}
              </ActionLink>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
