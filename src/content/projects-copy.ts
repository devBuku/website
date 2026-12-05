import { projectsCopySchema, type ProjectsCopy } from "./schema";

export const projectsCopy: ProjectsCopy = projectsCopySchema.parse({
  index: {
    kicker: "Index",
    title: "Projects",
    note: "Featured work first, then smaller projects. Case studies mark anything still missing instead of guessing it.",
    featuredLabel: "Featured work",
    moreLabel: "More projects",
    caseStudyLabel: "Case study",
  },
  caseStudy: {
    backLabel: "All projects",
    stackLabel: "Stack",
    linksLabel: "Links",
    metricsLabel: "Metrics",
    contributionLabel: "What I built",
    problemLabel: "Problem",
    architectureLabel: "Architecture",
    hardPartLabel: "Hard part",
    changesLabel: "What I would change",
    figureLabel: "Diagram",
    figurePending: "Diagram pending.",
    privateMessage: "Private repo; walkthrough on request.",
    previousLabel: "Previous",
    nextLabel: "Next",
  },
});
