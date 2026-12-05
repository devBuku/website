export type SiteLink =
  | { status: "live"; href: string; external: boolean }
  | { status: "placeholder" };

export type NavItem = {
  label: string;
  href: string;
};

/**
 * Interim site facts for the layout shell. Phase 2 replaces this file with a
 * Zod-validated version; values that are unknown stay placeholders so they
 * render as TBD instead of made-up links.
 */
export const site = {
  name: "Shubhayan Bagchi",
  location: "Kolkata, India",
  github: {
    status: "live",
    href: "https://github.com/devBuku",
    external: true,
  },
  linkedin: { status: "placeholder" },
  email: {
    status: "live",
    href: "mailto:shubhayanbagchi30@gmail.com",
    external: false,
  },
  resume: {
    status: "live",
    href: "/resume.pdf",
    external: false,
  },
} as const satisfies {
  name: string;
  location: string;
  github: SiteLink;
  linkedin: SiteLink;
  email: SiteLink;
  resume: SiteLink;
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
] as const satisfies readonly NavItem[];

export const socialNav: readonly { label: string; link: SiteLink }[] = [
  { label: "GitHub", link: site.github },
  { label: "LinkedIn", link: site.linkedin },
];
