import type { Project } from "@/content/schema";
import { TBD } from "@/lib/labels";

export function ProjectLinks({
  project,
  privateMessage,
}: {
  project: Project;
  privateMessage: string;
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

  const message =
    project.links.note ?? (project.private ? privateMessage : null);

  return (
    <div className="flex flex-col gap-3 text-sm">
      {links.length > 0 ? (
        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em]">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="border-b border-line pb-0.5 text-ink-soft transition-colors duration-150 ease-out hover:border-ink hover:text-ink"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      {message ? (
        <p className="max-w-md text-xs leading-relaxed text-muted">{message}</p>
      ) : null}

      {links.length === 0 && !message ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          Links {TBD}
        </p>
      ) : null}
    </div>
  );
}
