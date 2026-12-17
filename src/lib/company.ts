export type TeamMember = { name: string; role: string; bio: string };
// Add verified team profiles here; the page never generates placeholder people.
export const teamMembers: readonly TeamMember[] = [];

export const disciplines = [
  {
    name: "Strategy & product",
    text: "We work out what the first useful version must include and what can wait.",
  },
  {
    name: "UX & interface design",
    text: "Flows, prototypes and the final interface, designed so developers can build them as drawn.",
  },
  {
    name: "Software engineering",
    text: "Web platforms, mobile apps and the connections between them and your existing systems.",
  },
  {
    name: "Quality assurance",
    text: "We test the flows people depend on and check that new changes don’t break old ones.",
  },
  {
    name: "AI & automation",
    text: "Automating repetitive work, with clear rules for what a person still has to check.",
  },
  {
    name: "Cloud & operations",
    text: "Hosting, deployments and backups, planned from the start of the project.",
  },
] as const;
