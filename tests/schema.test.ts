import { describe, expect, it } from "vitest";
import {
  aboutSchema,
  metricSchema,
  projectSchema,
  siteLinkSchema,
  slugSchema,
} from "@/content/schema";
import { about } from "@/content/about";
import { projects } from "@/content/projects";

describe("slugSchema", () => {
  it("accepts lowercase words joined by single hyphens", () => {
    expect(slugSchema.safeParse("college-erp").success).toBe(true);
    expect(slugSchema.safeParse("pulse-check-2").success).toBe(true);
  });

  it("rejects spaces, capitals and repeated hyphens", () => {
    for (const slug of ["College ERP", "College-ERP", "college--erp", "-erp"]) {
      expect(slugSchema.safeParse(slug).success).toBe(false);
    }
  });
});

describe("metricSchema", () => {
  it("accepts a measured metric with a value", () => {
    expect(
      metricSchema.safeParse({
        label: "Uptime",
        value: "99.9",
        unit: "%",
        status: "measured",
      }).success,
    ).toBe(true);
  });

  it("rejects a measured metric without a value", () => {
    const result = metricSchema.safeParse({
      label: "Uptime",
      value: null,
      unit: null,
      status: "measured",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a placeholder metric that carries a number", () => {
    const result = metricSchema.safeParse({
      label: "Uptime",
      value: "99.9",
      unit: "%",
      status: "placeholder",
    });

    expect(result.success).toBe(false);
  });
});

describe("siteLinkSchema", () => {
  it("accepts a live link with a target", () => {
    expect(
      siteLinkSchema.safeParse({
        status: "live",
        href: "https://github.com/devBuku",
        external: true,
      }).success,
    ).toBe(true);
  });

  it("rejects a live link without a target", () => {
    expect(siteLinkSchema.safeParse({ status: "live", external: true }).success).toBe(
      false,
    );
  });

  it("accepts an explicit placeholder", () => {
    expect(siteLinkSchema.safeParse({ status: "placeholder" }).success).toBe(true);
  });
});

describe("aboutSchema portrait", () => {
  it("rejects a placeholder portrait that still has a source", () => {
    const result = aboutSchema.safeParse({
      ...about,
      portrait: { src: "/portrait.jpg", alt: "Portrait", placeholder: true },
    });

    expect(result.success).toBe(false);
  });

  it("rejects a real portrait without a source", () => {
    const result = aboutSchema.safeParse({
      ...about,
      portrait: { src: null, alt: "Portrait", placeholder: false },
    });

    expect(result.success).toBe(false);
  });
});

describe("projectSchema", () => {
  it("rejects a project with a malformed slug", () => {
    const result = projectSchema.safeParse({ ...projects[0], slug: "Bad Slug" });

    expect(result.success).toBe(false);
  });

  it("accepts a valid project", () => {
    expect(projectSchema.safeParse(projects[0]).success).toBe(true);
  });

  it("rejects a project with a missing slug", () => {
    const result = projectSchema.safeParse({ ...projects[0], slug: undefined });

    expect(result.success).toBe(false);
  });

  it("rejects a project with an invalid URL", () => {
    const result = projectSchema.safeParse({
      ...projects[0],
      links: { ...projects[0].links, repo: "not a url" },
    });

    expect(result.success).toBe(false);
  });

  it("rejects a project with an unknown kind", () => {
    const result = projectSchema.safeParse({
      ...projects[0],
      kind: "volunteer",
    });

    expect(result.success).toBe(false);
  });
});

describe("project content invariants", () => {
  type Project = (typeof projects)[number];

  const hasLink = (project: Project) =>
    [
      project.links.repo,
      project.links.demo,
      project.links.docs,
      project.links.note,
    ].some((link) => link !== null);

  it("uses a unique slug for every project", () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every featured project a summary and a link, a private flag or planned TBD links", () => {
    for (const project of projects.filter((item) => item.featured)) {
      expect(project.summary.length).toBeGreaterThan(0);

      const plannedWithTbdLinks =
        project.status === "planned" && !hasLink(project);

      expect(hasLink(project) || project.private || plannedWithTbdLinks).toBe(
        true,
      );
    }
  });

  it("gives every private project no code link", () => {
    for (const project of projects.filter((item) => item.private)) {
      expect(project.links.repo).toBeNull();
    }
  });
});

describe("metricSchema status", () => {
  it("rejects a status that is neither measured nor placeholder", () => {
    const result = metricSchema.safeParse({
      label: "Uptime",
      value: null,
      unit: "%",
      status: "unknown",
    });

    expect(result.success).toBe(false);
  });
});
