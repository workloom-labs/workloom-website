import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

/**
 * Frontmatter every file in content/projects/ must have.
 * See content/projects/_template.md for an example.
 */
const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  owner: z.enum(["eshan", "apoorva"]),
  stack: z.array(z.string().min(1)).min(1),
  liveUrl: z.url().optional(),
  videoUrl: z.url().optional(),
  /** Lower numbers are listed first. */
  order: z.number().int().default(100),
  /** Drafts are never listed. */
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export type Project = ProjectFrontmatter & {
  /** Filename without `.md`; used for the /work/[slug] URL. */
  slug: string;
  /** Markdown body: the problem, what we built, the stack, the demo. */
  body: string;
};

function isProjectFile(fileName: string): boolean {
  // Files starting with "_" (like the template) are ignored.
  return fileName.endsWith(".md") && !fileName.startsWith("_");
}

function readProject(fileName: string): Project {
  const filePath = path.join(PROJECTS_DIR, fileName);
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const parsed = projectFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/projects/${fileName}:\n${z.prettifyError(parsed.error)}`,
    );
  }

  return {
    ...parsed.data,
    slug: fileName.replace(/\.md$/, ""),
    body: content.trim(),
  };
}

/**
 * All published projects, sorted by `order` then title.
 *
 * Reads synchronously so the result is part of the prerendered static shell
 * under Cache Components (no `use cache` or Suspense needed).
 */
export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  return fs
    .readdirSync(PROJECTS_DIR)
    .filter(isProjectFile)
    .map(readProject)
    .filter((project) => !project.draft)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
