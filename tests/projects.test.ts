import { describe, expect, it } from "vitest";
import { generateStaticParams } from "@/app/projects/[slug]/page";
import { projects } from "@/content/projects";
import { slugSchema } from "@/content/schema";

const params = generateStaticParams();
const builtSlugs = params.map((param) => param.slug);

describe("project static params", () => {
  it("builds a page for every project", () => {
    expect([...builtSlugs].sort()).toEqual(
      projects.map((project) => project.slug).sort(),
    );
  });

  it("includes every featured project", () => {
    const built = new Set(builtSlugs);

    for (const project of projects.filter((item) => item.featured)) {
      expect(built.has(project.slug)).toBe(true);
    }
  });

  it("uses unique, valid slugs", () => {
    expect(new Set(builtSlugs).size).toBe(builtSlugs.length);

    for (const slug of builtSlugs) {
      expect(slugSchema.safeParse(slug).success).toBe(true);
    }
  });
});
