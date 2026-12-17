import { projects, type Project } from "./projects";

export type WorkGridItem = {
  project: Project;
  description: string;
};

const toItem = (project: Project): WorkGridItem => ({
  project,
  description: project.cardText,
});

export const workGrid: WorkGridItem[] = projects.map(toItem);
export const productItems = workGrid.filter(
  (item) => item.project.kind === "product",
);
export const clientItems = workGrid.filter(
  (item) => item.project.kind === "client",
);
export const designItems = workGrid.filter(
  (item) => item.project.kind === "design",
);
/** Homepage selection: projects marked `featured`, in project order. */
export const featuredItems = workGrid.filter(
  (item) => item.project.kind !== "product" && item.project.featured,
);
