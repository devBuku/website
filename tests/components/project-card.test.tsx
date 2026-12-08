// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

const privateProject = projects.find((project) => project.private);

afterEach(cleanup);

describe("ProjectCard for a private project", () => {
  it("shows the Private tag and no code links", () => {
    if (!privateProject) {
      throw new Error("test needs at least one private project");
    }

    render(<ProjectCard project={privateProject} />);

    expect(screen.getByText("Private")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /repo/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /live/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /docs/i })).toBeNull();
  });
});
