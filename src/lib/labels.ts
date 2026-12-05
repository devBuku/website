import type { Project, Skill } from "@/content/schema";

export const TBD = "TBD";
export const PLACEHOLDER_TAG = "[placeholder]";

export const KIND_LABEL: Record<Project["kind"], string> = {
  personal: "Personal",
  team: "Team",
  hackathon: "Hackathon",
};

export const STATUS_LABEL: Record<Project["status"], string> = {
  planned: "Planned",
  "in-progress": "In progress",
  done: "Done",
  unknown: TBD,
};

export const SKILL_STATUS_LABEL: Record<
  NonNullable<Skill["status"]>,
  string
> = {
  using: "Using",
  learning: "Learning",
};
