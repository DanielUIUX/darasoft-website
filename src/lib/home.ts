export type Service = { number: string; title: string; description: string };
export const services: readonly Service[] = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Internal platforms, client portals and company websites, built with mainstream, well-documented technology.",
  },
  {
    number: "02",
    title: "Mobile App Development",
    description:
      "iOS and Android apps for customers or for your own staff, including apps that must keep working without signal.",
  },
  {
    number: "03",
    title: "UI / UX Design",
    description:
      "We map the flows and test clickable prototypes with real users before any code is written.",
  },
  {
    number: "04",
    title: "Quality Assurance & Testing",
    description:
      "Manual and automated tests, so a new feature doesn’t break the ones you already rely on.",
  },
  {
    number: "05",
    title: "AI, Automation & Integrations",
    description:
      "Reading invoices and documents automatically, moving data between systems, notifying the right person at the right time.",
  },
  {
    number: "06",
    title: "DevOps & Cloud Infrastructure",
    description:
      "Hosting, automatic deployments, backups and monitoring, set up so that releases become routine.",
  },
  {
    number: "07",
    title: "Technology Consulting",
    description:
      "A second opinion on an architecture, an offer from another supplier or a project that has stalled.",
  },
  {
    number: "08",
    title: "Maintenance & Support",
    description:
      "Updates, fixes and small improvements after launch, with someone who answers when you write.",
  },
];
