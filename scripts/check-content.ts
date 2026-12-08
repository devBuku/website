import { about } from "../src/content/about";
import { notesPage } from "../src/content/notes";
import { projects } from "../src/content/projects";
import { skillAreas } from "../src/content/skills";
import { nav, site } from "../src/content/site";
import type { Project, SiteLink } from "../src/content/schema";

const problems: string[] = [];
const placeholders: string[] = [];

const linkNames = ["repo", "demo", "docs"] as const;
const caseStudyNames = ["problem", "architecture", "hardPart", "changes"] as const;

function checkProject(project: Project) {
  if (project.status === "unknown") {
    placeholders.push(`projects/${project.slug}: status TBD`);
  }

  if (project.stack.length === 0) {
    placeholders.push(`projects/${project.slug}: stack TBD`);
  }

  for (const name of linkNames) {
    if (project.links[name] === null) {
      placeholders.push(`projects/${project.slug}: ${name} link TBD`);
    }
  }

  if (
    project.private &&
    (project.links.repo || project.links.demo || project.links.docs)
  ) {
    problems.push(
      `projects/${project.slug}: private project exposes a public link`,
    );
  }

  for (const metric of project.metrics) {
    if (metric.status === "placeholder") {
      const unit = metric.unit ? ` (${metric.unit})` : "";
      placeholders.push(
        `projects/${project.slug}: metric "${metric.label}"${unit} TBD`,
      );
    }
  }

  if (project.featured) {
    for (const name of caseStudyNames) {
      if (project.caseStudy[name] === null) {
        placeholders.push(`projects/${project.slug}: case study ${name} TBD`);
      }
    }
  }
}

const projectSlugs = new Set<string>();
const figureLabels = new Set<string>();

for (const project of projects) {
  if (projectSlugs.has(project.slug)) {
    problems.push(`duplicate project slug: ${project.slug}`);
  }
  projectSlugs.add(project.slug);

  if (project.figure !== null) {
    if (figureLabels.has(project.figure)) {
      problems.push(`duplicate figure label: ${project.figure}`);
    }
    figureLabels.add(project.figure);
  }

  checkProject(project);
}

const featured = projects.filter((project) => project.featured);

if (featured.length === 0) {
  problems.push("no featured projects");
}

const areaSlugs = new Set<string>();

for (const area of skillAreas) {
  if (areaSlugs.has(area.slug)) {
    problems.push(`duplicate skill area slug: ${area.slug}`);
  }
  areaSlugs.add(area.slug);

  if (area.skills.length === 0) {
    placeholders.push(`skills/${area.slug}: no skills listed`);
  }

  for (const skill of area.skills) {
    if (skill.status === null) {
      placeholders.push(`skills/${area.slug}: ${skill.name} status TBD`);
    }
  }
}

if (!skillAreas.some((area) => area.onHome)) {
  problems.push("no skill areas are marked for the home page");
}

const navHrefs = new Set(nav.map((item) => item.href));

if (navHrefs.size !== nav.length) {
  problems.push("duplicate nav hrefs");
}

const siteLinks: Record<string, SiteLink> = {
  GitHub: site.github,
  LinkedIn: site.linkedin,
  Email: site.email,
  Resume: site.resume,
};

for (const [label, link] of Object.entries(siteLinks)) {
  if (link.status === "placeholder") {
    placeholders.push(`site: ${label} link TBD`);
  }
}

if (site.email.status === "live" && !site.email.href.startsWith("mailto:")) {
  problems.push("site: email link must be a mailto: address");
}

if (about.portrait.placeholder) {
  placeholders.push("about: portrait TBD");
}

const topicSlugs = new Set<string>();

for (const topic of notesPage.topics) {
  if (topicSlugs.has(topic.slug)) {
    problems.push(`duplicate note topic slug: ${topic.slug}`);
  }
  topicSlugs.add(topic.slug);
}

const skillCount = skillAreas.reduce(
  (total, area) => total + area.skills.length,
  0,
);

console.log(
  `Content OK: ${projects.length} projects (${featured.length} featured), ${skillAreas.length} skill areas, ${skillCount} skills, ${notesPage.topics.length} note topics.`,
);
console.log(`\nPlaceholders (${placeholders.length}):`);

for (const line of placeholders) {
  console.log(`  - ${line}`);
}

if (problems.length > 0) {
  console.error(`\nProblems (${problems.length}):`);
  for (const line of problems) {
    console.error(`  - ${line}`);
  }
  process.exitCode = 1;
} else {
  console.log("\nNo structural problems.");
}
