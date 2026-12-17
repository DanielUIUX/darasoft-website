import { projects, type Project } from "./projects";

export type WorkGridItem = {
  project: Project;
  description: string;
};

// Every project uses the same card. Only the short editorial copy varies.
const presentation: Record<string, Partial<Omit<WorkGridItem, "project">>> = {
  "darasoft-transport": {
    description: "Trips, trucks, drivers and documents in one place.",
  },
  "pin-tiler": { description: "A storefront shaped around products." },
  "bulbi-de-crini": { description: "An online store for flower bulbs." },
  eldad: { description: "A space for media and streaming." },
};

export const workGrid: WorkGridItem[] = projects.map((project) => ({
  project,
  description: project.summary,
  ...presentation[project.slug],
}));
