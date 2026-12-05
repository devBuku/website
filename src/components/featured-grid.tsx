import type { Project } from "@/content/schema";
import { ProjectCard } from "./project-card";

const bentoSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-12",
];

export function FeaturedGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-12">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          className={`${bentoSpans[index] ?? "lg:col-span-6"} ${
            index === projects.length - 1 ? "sm:col-span-2" : ""
          }`}
        />
      ))}
    </div>
  );
}
