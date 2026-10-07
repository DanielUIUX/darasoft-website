export type Project = {
  slug: string;
  name: string;
  type: string;
  summary: string;
  status: "Concept case study" | "Project preview";
  visual: "transport" | "tiles" | "botanical" | "media";
  role?: string;
  stack?: readonly string[];
  capabilities: readonly string[];
  overview: string;
  problem?: string;
  approach?: string;
  built?: readonly { title: string; text: string }[];
  decisions?: readonly { title: string; text: string }[];
  outcome?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "darasoft-transport",
    name: "DaraSoft Transport",
    type: "Custom logistics / fleet / operations platform",
    summary:
      "A transport-management concept bringing fleet activity, operational work and planning into one product direction.",
    status: "Concept case study",
    visual: "transport",
    role: "Product thinking · UI/UX · Software development",
    capabilities: ["Product thinking", "UI/UX", "Software development"],
    overview:
      "DaraSoft Transport is a transport-management and operations platform concept developed for companies managing truck fleets. Its scope connects the daily operational view with the records and planning that support it.",
    problem:
      "Managing a truck fleet means keeping several connected areas in view: trips, vehicles, drivers, documents and the cost of operating them. The product problem is how to make those relationships understandable without turning every screen into a dashboard.",
    approach:
      "Organise the product around the work: understand the operational picture, move into a trip or fleet area, then review the supporting information. Product thinking, interface design and software development share that structure.",
    built: [
      {
        title: "The operational picture",
        text: "An operational dashboard and live map / fleet-control area form the central product concept, with trips, fleet, drivers and operations as connected areas.",
      },
      {
        title: "The supporting records",
        text: "Documents, compliance and maintenance sit alongside operational work, so the concept covers the records that matter beyond a single trip.",
      },
      {
        title: "The planning perspective",
        text: "Costs, analytics, reports, planning and profitability complete the scope. They provide a place to examine the business side of fleet operations.",
      },
    ],
    decisions: [
      {
        title: "Overview before detail",
        text: "The concept gives fleet control a central position, with trips, fleet and drivers organised as distinct operational areas. The overview establishes context before a person moves into a specific task.",
      },
      {
        title: "Related work, distinct spaces",
        text: "Operational tasks and planning have different information needs. The presentation gives each room while keeping them within the same navigation language.",
      },
      {
        title: "Operations and business context",
        text: "Documents, compliance and maintenance form one part of the scope. Costs, analytics, reports and profitability provide a separate planning perspective on the same fleet operation.",
      },
    ],
    outcome:
      "The result presented here is a coherent platform concept for truck-fleet management, covering operational control, supporting records and planning. Production rollout, integrations and measured business outcomes are not asserted in this case study.",
  },
  {
    slug: "pin-tiler",
    name: "Pin Tiler",
    type: "eCommerce / product experience",
    summary:
      "A product-focused storefront with a custom DaraSoft theme on WordPress and WooCommerce.",
    status: "Project preview",
    visual: "tiles",
    role: "UX/UI · Custom theme development",
    stack: ["WordPress", "WooCommerce", "Custom DaraSoft theme"],
    capabilities: ["Custom eCommerce", "UX/UI", "Responsive development"],
    overview:
      "Pin Tiler is a custom eCommerce experience built with WordPress and WooCommerce, using a custom DaraSoft theme. The confirmed scope includes UX/UI, responsive implementation and a product-focused storefront.",
  },
  {
    slug: "bulbi-de-crini",
    name: "Bulbi de Crini",
    type: "eCommerce / digital commerce",
    summary:
      "Digital commerce, presented through a product-led visual direction.",
    status: "Project preview",
    visual: "botanical",
    capabilities: ["eCommerce", "Digital commerce"],
    overview:
      "Bulbi de Crini is represented in the DaraSoft portfolio as an eCommerce and digital commerce project. This preview introduces the project category; detailed delivery scope and product imagery will be added when confirmed.",
  },
  {
    slug: "eldad",
    name: "Eldad",
    type: "Web / media / streaming experience",
    summary: "A web experience in the media and streaming space.",
    status: "Project preview",
    visual: "media",
    capabilities: ["Web", "Media", "Streaming experience"],
    overview:
      "Eldad is represented as a web, media and streaming experience. This project preview establishes that scope without assuming a technology stack, integrations or audience results.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
