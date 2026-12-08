import { homeSchema, type Home } from "./schema";

export const home: Home = homeSchema.parse({
  hero: {
    kicker: "Portfolio",
    tagline:
      "Backend and fullstack work across APIs, databases and real-time systems.",
    primaryAction: "Projects",
    secondaryAction: "Resume",
  },
  work: {
    kicker: "01 — 06",
    title: "What I work on",
    note: "Six areas, with the status each one has today based on the project list.",
  },
  projects: {
    kicker: "Selected work",
    title: "Featured projects",
    note: "Five of ten projects. The full list, including smaller work, is on the projects page.",
    moreLabel: "All projects",
  },
  metrics: {
    kicker: "Measurements",
    title: "Numbers, when measured",
    note: "Every figure stays marked until a real benchmark exists. Nothing here is estimated.",
  },
  contact: {
    kicker: "Contact",
    title: "Get in touch",
    note: "For work, email is the best route. The resume has the short version.",
    githubLabel: "GitHub",
    resumeLabel: "Resume",
  },
});
