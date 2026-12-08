import Link from "next/link";
import type { Project } from "@/content/schema";
import { KIND_LABEL, STATUS_LABEL, TBD } from "@/lib/labels";
import { Tag } from "./tag";

const linkClass =
  "border-b border-line pb-0.5 text-ink-soft transition-colors duration-150 ease-out hover:border-ink hover:text-ink";

export function ProjectCard({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const links = [
    project.links.repo
      ? { label: "Repo", href: project.links.repo }
      : null,
    project.links.demo
      ? { label: "Live", href: project.links.demo }
      : null,
    project.links.docs
      ? { label: "Docs", href: project.links.docs }
      : null,
  ].filter((link) => link !== null);

  return (
    <article
      className={`flex flex-col bg-canvas p-6 transition-colors duration-150 ease-out hover:bg-surface sm:p-8 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
        <span>{KIND_LABEL[project.kind]}</span>
        <span aria-hidden="true">/</span>
        <span>{STATUS_LABEL[project.status]}</span>
        {project.private ? <Tag>Private</Tag> : null}
      </div>

      <h3 className="mt-5 font-serif text-2xl leading-tight tracking-tight sm:text-3xl">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-colors duration-150 ease-out hover:text-muted"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft">
        {project.summary}
      </p>

      {project.stack.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 5).map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
          {project.stack.length > 5 ? (
            <li>
              <Tag>+{project.stack.length - 5} more</Tag>
            </li>
          ) : null}
        </ul>
      ) : (
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          Stack {TBD}
        </p>
      )}

      <div className="mt-auto flex flex-col gap-3 pt-8 text-sm">
        {links.length > 0 ? (
          <ul className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.1em]">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        {project.links.note ? (
          <p className="text-xs leading-relaxed text-muted">
            {project.links.note}
          </p>
        ) : null}

        {links.length === 0 && !project.links.note && !project.private ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Links {TBD}
          </p>
        ) : null}
      </div>
    </article>
  );
}
