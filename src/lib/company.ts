export type TeamMember = { name: string; role: string; bio: string };
// Add verified team profiles here; the page never generates placeholder people.
export const teamMembers: readonly TeamMember[] = [];

export const disciplines = [
  {
    name: "Strategy & product",
    text: "Understand the workflow, identify constraints and decide what belongs in the first useful release.",
  },
  {
    name: "UX & interface design",
    text: "Make the structure clear, explore interactions and turn decisions into an interface the team can build.",
  },
  {
    name: "Software engineering",
    text: "Develop web platforms, mobile applications and the systems that connect their data and behavior.",
  },
  {
    name: "Quality assurance",
    text: "Check the important journeys, challenge assumptions and protect existing behavior as a product changes.",
  },
  {
    name: "AI & automation",
    text: "Connect repetitive work and information flows, with clear boundaries for automated decisions and human review.",
  },
  {
    name: "Cloud & operations",
    text: "Plan environments, deployments and ongoing care alongside development, rather than leaving them until launch.",
  },
] as const;
