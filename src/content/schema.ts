import { z } from "zod";

export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "use lowercase words separated by single hyphens",
  );

/**
 * A link is either live or explicitly unknown. Unknown links render as TBD
 * and must never be replaced with a guessed URL.
 */
export const siteLinkSchema = z.discriminatedUnion("status", [
  z.object({
    status: z.literal("live"),
    href: z.string().min(1),
    external: z.boolean(),
  }),
  z.object({ status: z.literal("placeholder") }),
]);

export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const metricSchema = z
  .object({
    label: z.string().min(1),
    value: z.string().min(1).nullable(),
    unit: z.string().min(1).nullable(),
    status: z.enum(["measured", "placeholder"]),
  })
  .superRefine((metric, ctx) => {
    if (metric.status === "measured" && metric.value === null) {
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "a measured metric needs a value",
      });
    }

    if (metric.status === "placeholder" && metric.value !== null) {
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "a placeholder metric must not carry a number",
      });
    }
  });

export const projectLinksSchema = z.object({
  repo: z.url().nullable(),
  demo: z.url().nullable(),
  docs: z.url().nullable(),
  note: z.string().min(1).nullable(),
});

export const caseStudySchema = z.object({
  problem: z.string().min(1).nullable(),
  architecture: z.string().min(1).nullable(),
  hardPart: z.string().min(1).nullable(),
  changes: z.string().min(1).nullable(),
});

export const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  kind: z.enum(["personal", "team", "hackathon"]),
  status: z.enum(["planned", "in-progress", "done", "unknown"]),
  summary: z.string().min(1),
  stack: z.array(z.string().min(1)),
  links: projectLinksSchema,
  featured: z.boolean(),
  private: z.boolean(),
  figure: z.string().min(1).nullable().default(null),
  contribution: z.string().min(1).nullable(),
  metrics: z.array(metricSchema),
  caseStudy: caseStudySchema,
});

export const projectsSchema = z.array(projectSchema);

export const skillSchema = z.object({
  name: z.string().min(1),
  status: z.enum(["using", "learning"]).nullable(),
});

export const skillAreaSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  onHome: z.boolean(),
  skills: z.array(skillSchema),
});

export const skillAreasSchema = z.array(skillAreaSchema);

export const aboutSchema = z
  .object({
    kicker: z.string().min(1),
    title: z.string().min(1),
    intro: z.string().min(1),
    bio: z.array(z.string().min(1)).min(1),
    education: z.object({
      degree: z.string().min(1),
      completed: z.string().min(1),
    }),
    roles: z.array(
      z.object({
        title: z.string().min(1),
        org: z.string().min(1),
      }),
    ),
    portrait: z
      .object({
        src: z.string().min(1).nullable(),
        alt: z.string().min(1),
        placeholder: z.boolean(),
      })
      .superRefine((portrait, ctx) => {
        if (portrait.placeholder && portrait.src !== null) {
          ctx.addIssue({
            code: "custom",
            path: ["src"],
            message: "a placeholder portrait must not have a source",
          });
        }

        if (!portrait.placeholder && portrait.src === null) {
          ctx.addIssue({
            code: "custom",
            path: ["src"],
            message: "a real portrait needs a source",
          });
        }
      }),
    labels: z.object({
      bioLabel: z.string().min(1),
      educationLabel: z.string().min(1),
      degreeLabel: z.string().min(1),
      completedLabel: z.string().min(1),
      rolesLabel: z.string().min(1),
      skillsLabel: z.string().min(1),
      skillsTitle: z.string().min(1),
      skillsNote: z.string().min(1),
      resumeLabel: z.string().min(1),
    }),
  });

export const noteTopicSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  status: z.literal("writing-up-soon"),
});

export const notesPageSchema = z.object({
  kicker: z.string().min(1),
  title: z.string().min(1),
  note: z.string().min(1),
  statusLabel: z.string().min(1),
  topics: z.array(noteTopicSchema).min(1),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  url: z.url(),
  location: z.string().min(1),
  github: siteLinkSchema,
  linkedin: siteLinkSchema,
  email: siteLinkSchema,
  resume: siteLinkSchema,
});

export const sectionCopySchema = z.object({
  kicker: z.string().min(1),
  title: z.string().min(1),
  note: z.string().min(1),
});

export const homeSchema = z.object({
  hero: z.object({
    kicker: z.string().min(1),
    tagline: z.string().min(1),
    primaryAction: z.string().min(1),
    secondaryAction: z.string().min(1),
  }),
  work: sectionCopySchema,
  projects: sectionCopySchema.extend({
    moreLabel: z.string().min(1),
  }),
  metrics: sectionCopySchema,
  contact: z.object({
    kicker: z.string().min(1),
    title: z.string().min(1),
    note: z.string().min(1),
    githubLabel: z.string().min(1),
    resumeLabel: z.string().min(1),
  }),
});

export const projectsIndexSchema = z.object({
  kicker: z.string().min(1),
  title: z.string().min(1),
  note: z.string().min(1),
  featuredLabel: z.string().min(1),
  moreLabel: z.string().min(1),
  caseStudyLabel: z.string().min(1),
});

export const caseStudyCopySchema = z.object({
  backLabel: z.string().min(1),
  stackLabel: z.string().min(1),
  linksLabel: z.string().min(1),
  metricsLabel: z.string().min(1),
  contributionLabel: z.string().min(1),
  problemLabel: z.string().min(1),
  architectureLabel: z.string().min(1),
  hardPartLabel: z.string().min(1),
  changesLabel: z.string().min(1),
  figureLabel: z.string().min(1),
  figurePlanned: z.string().min(1),
  privateMessage: z.string().min(1),
  previousLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const projectsCopySchema = z.object({
  index: projectsIndexSchema,
  caseStudy: caseStudyCopySchema,
});

export type SiteLink = z.infer<typeof siteLinkSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type Metric = z.infer<typeof metricSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillArea = z.infer<typeof skillAreaSchema>;
export type About = z.infer<typeof aboutSchema>;
export type NoteTopic = z.infer<typeof noteTopicSchema>;
export type NotesPage = z.infer<typeof notesPageSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Home = z.infer<typeof homeSchema>;
export type ProjectsCopy = z.infer<typeof projectsCopySchema>;
