import Link from "next/link";
import { nav, socialNav, site, type SiteLink } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="transition-colors duration-150 ease-out hover:text-ink"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function LinkItem({ label, link }: { label: string; link: SiteLink }) {
  if (link.status === "placeholder") {
    return (
      <span className="text-muted/70">
        {label}
        <span className="ml-1 align-super text-[9px] tracking-normal">TBD</span>
      </span>
    );
  }

  if (link.external) {
    return <ExternalLink href={link.href}>{label}</ExternalLink>;
  }

  return (
    <Link
      href={link.href}
      className="transition-colors duration-150 ease-out hover:text-ink"
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight transition-colors duration-150 ease-out hover:text-muted"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-5">
          <nav aria-label="Primary">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-150 ease-out hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {socialNav.map((item) => (
                <li key={item.label}>
                  <LinkItem label={item.label} link={item.link} />
                </li>
              ))}
              <li>
                <LinkItem label="Resume" link={site.resume} />
              </li>
              <li>
                <LinkItem label="Email" link={site.email} />
              </li>
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
