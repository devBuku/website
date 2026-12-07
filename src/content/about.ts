import { aboutSchema, type About } from "./schema";

/**
 * Profile facts come from PLAN.md: a B.Tech in Computer Science and Engineering
 * completed in September 2026, Kolkata, and the Coding Club group leader role.
 * No employer, date or metric is guessed.
 */
export const about: About = aboutSchema.parse({
  kicker: "Profile",
  title: "About",
  intro: "Backend and fullstack developer based in Kolkata.",
  bio: [
    "I build web applications end to end, with most of the work on the API, the database and the parts that keep a request moving: authentication, background jobs and real-time updates.",
    "I finished a B.Tech in Computer Science and Engineering in September 2026, and I am looking for backend, fullstack or web developer roles.",
  ],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    completed: "September 2026",
  },
  roles: [{ title: "Group leader", org: "Coding Club" }],
  portrait: {
    src: "/portrait.jpg",
    alt: "Portrait of Shubhayan Bagchi",
    placeholder: false,
  },
  labels: {
    bioLabel: "Bio",
    educationLabel: "Education",
    degreeLabel: "Degree",
    completedLabel: "Completed",
    rolesLabel: "Roles",
    skillsLabel: "Skills",
    skillsTitle: "What I work with",
    skillsNote:
      "Every area in the project list, with the status each skill has today.",
    resumeLabel: "Resume (PDF)",
  },
});
