import {
  navItemSchema,
  siteSchema,
  type NavItem,
  type SiteLink,
} from "./schema";

export type { SiteLink };

/**
 * Site-level facts. LinkedIn is still unknown, so it stays a placeholder and
 * renders as TBD rather than a guessed profile URL.
 */
export const site = siteSchema.parse({
  name: "Shubhayan Bagchi",
  title: "Shubhayan Bagchi",
  description: "Portfolio and notes by Shubhayan Bagchi.",
  url: "https://devbuku.vercel.app",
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
});

export const nav: NavItem[] = navItemSchema.array().parse([
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
]);

export const socialNav: readonly { label: string; link: SiteLink }[] = [
  { label: "GitHub", link: site.github },
  { label: "LinkedIn", link: site.linkedin },
];
