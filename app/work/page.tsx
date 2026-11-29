import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <PagePlaceholder
      title="Work"
      purpose="Prove we can build."
      mustInclude={[
        "Project write-ups: problem, what we built, stack",
        "Live link or video for each project",
      ]}
    >
      <h2 className="mt-8 text-sm font-medium">
        Projects loaded from content/projects ({projects.length})
      </h2>
      {projects.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">
          No published projects yet.
        </p>
      ) : (
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          {projects.map((project) => (
            <li key={project.slug}>
              {project.title}: {project.summary}
            </li>
          ))}
        </ul>
      )}
    </PagePlaceholder>
  );
}
