import Image from "next/image";
import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { about } from "@/content/about";
import { skillAreas } from "@/content/skills";
import { site } from "@/content/site";
import { SKILL_STATUS_LABEL, TBD } from "@/lib/labels";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: about.title,
  description: about.intro,
  path: "/about",
});

export default function AboutPage() {
  const portraitSrc = about.portrait.placeholder ? null : about.portrait.src;

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-20 sm:py-24">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {about.kicker}
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">
              {about.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {about.intro}
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-[1080px] gap-10 px-6 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="max-w-sm">
              <div className="relative aspect-square overflow-hidden border border-line bg-surface">
                {portraitSrc ? (
                  <Image
                    src={portraitSrc}
                    alt={about.portrait.alt}
                    width={900}
                    height={900}
                    sizes="(min-width: 1024px) 340px, (min-width: 640px) 384px, 100vw"
                    className="h-full w-full object-cover grayscale"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                      {TBD}
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {site.location}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 lg:col-start-6" delay={40}>
            <h2
              id="bio-heading"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
            >
              {about.labels.bioLabel}
            </h2>
            <div className="mt-4 space-y-4">
              {about.bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-2xl leading-relaxed text-ink-soft"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {about.labels.educationLabel}
            </h2>
            <dl className="mt-4 border-t border-line">
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  {about.labels.degreeLabel}
                </dt>
                <dd className="text-sm text-ink-soft">
                  {about.education.degree}
                </dd>
              </div>
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  {about.labels.completedLabel}
                </dt>
                <dd className="text-sm text-ink-soft">
                  {about.education.completed}
                </dd>
              </div>
            </dl>

            {about.roles.length > 0 ? (
              <>
                <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {about.labels.rolesLabel}
                </h2>
                <ul className="mt-4 border-t border-line">
                  {about.roles.map((role) => (
                    <li
                      key={`${role.title}-${role.org}`}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-3"
                    >
                      <span className="text-sm text-ink-soft">
                        {role.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                        {role.org}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="mt-8">
              {site.resume.status === "live" ? (
                <ActionLink href={site.resume.href} variant="outline">
                  {about.labels.resumeLabel}
                </ActionLink>
              ) : (
                <span className="inline-flex h-11 items-center border border-line px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {about.labels.resumeLabel} {TBD}
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-14 sm:py-20">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {about.labels.skillsLabel}
                </p>
                <h2
                  id="skills-heading"
                  className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl"
                >
                  {about.labels.skillsTitle}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted lg:col-span-5 lg:col-start-8 lg:pt-1">
                {about.labels.skillsNote}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {skillAreas.map((area, index) => {
              const spansLast =
                index === skillAreas.length - 1 && skillAreas.length % 2 === 1;

              return (
                <Reveal
                  key={area.slug}
                  delay={index * 40}
                  className={spansLast ? "h-full sm:col-span-2" : "h-full"}
                >
                  <div className="h-full bg-canvas p-5 sm:p-6">
                    <h3 className="text-base font-medium text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {area.description}
                    </p>

                    <ul className="mt-4">
                      {area.skills.length > 0 ? (
                        area.skills.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-baseline justify-between gap-3 border-t border-line py-1.5 text-sm"
                          >
                            <span className="text-ink-soft">{skill.name}</span>
                            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                              {skill.status
                                ? SKILL_STATUS_LABEL[skill.status]
                                : TBD}
                            </span>
                          </li>
                        ))
                      ) : (
                        <li className="border-t border-line py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                          {TBD}
                        </li>
                      )}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
