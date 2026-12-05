import Link from "next/link";
import { nav, socialNav, site, type SiteLink } from "@/content/site";

function FooterLink({ label, link }: { label: string; link: SiteLink }) {
  if (link.status === "placeholder") {
    return (
      <span className="text-muted/70">
        {label}
        <span className="ml-1 text-[9px] tracking-normal">TBD</span>
      </span>
    );
  }

  const className =
    "text-ink-soft transition-colors duration-150 ease-out hover:text-ink";

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-[1080px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Pages
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-soft transition-colors duration-150 ease-out hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Elsewhere
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {socialNav.map((item) => (
              <li key={item.label}>
                <FooterLink label={item.label} link={item.link} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <FooterLink label="Email" link={site.email} />
            </li>
            <li>
              <FooterLink label="Resume" link={site.resume} />
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Colophon
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Set in Newsreader, Geist and Geist Mono. Built with Next.js and
            Tailwind CSS.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            {site.location}
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto w-full max-w-[1080px] px-6 py-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            © 2026 {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
