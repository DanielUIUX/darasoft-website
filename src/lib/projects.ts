export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  /** "product": built and sold by Darasoft. "client": built for a client. */
  kind: "product" | "client";
  status: "Darasoft product" | "Client project";
  type: string;
  summary: string;
  /** Short line used on the project cards. */
  cardText: string;
  /** Fallback illustration, used only when there is no cover image. */
  visual: "transport" | "tiles" | "botanical" | "media";
  /** Card image, 4:3 (1600 × 1200 px), in public/work/. */
  cover?: string;
  /** Wide image for the top of the case study, 2:1. Falls back to cover. */
  hero?: string;
  /** Real screenshots shown on the case study page. */
  screens?: { desktop: string; mobile: string };
  links?: readonly ProjectLink[];
  client?: string;
  role: string;
  stack?: readonly string[];
  capabilities: readonly string[];
  overview: string;
  problem?: string;
  approach?: string;
  built: readonly { title: string; text: string }[];
};

const images = (slug: string) => ({
  cover: `/work/${slug}-cover.jpg`,
  screens: {
    desktop: `/work/${slug}-desktop.jpg`,
    mobile: `/work/${slug}-mobile.jpg`,
  },
});

export const projects: readonly Project[] = [
  {
    slug: "darasoft-transport",
    name: "Darasoft Transport",
    kind: "product",
    status: "Darasoft product",
    type: "Transport management platform (TMS)",
    summary:
      "Our own platform for transport companies: orders received by email, in PDF, as an image or in Word become trips.",
    cardText:
      "Orders, trips, fleet, drivers and documents for transport companies.",
    visual: "transport",
    ...images("darasoft-transport"),
    links: [{ label: "darasofttrans.com", href: "https://darasofttrans.com/" }],
    role: "Product, design and development",
    capabilities: ["Product", "UI/UX", "Web platform", "Mobile app"],
    overview:
      "Darasoft Transport is a TMS platform we build and sell to transport companies with their own fleet, from a few trucks to more than 50. It reads the orders a company receives by email, in PDF, as an image or in Word and turns them into trips. The dispatcher checks the data, assigns the driver and the truck and follows the trip until delivery.",
    problem:
      "Managing a truck fleet means keeping several connected areas in view: trips, vehicles, drivers, documents and the cost of operating them. The product problem is how to make those relationships understandable without turning every screen into a dashboard.",
    approach:
      "Organise the product around the work: understand the operational picture, move into a trip or fleet area, then review the supporting information. Product thinking, interface design and software development share that structure.",
    built: [
      {
        title: "From order to trip",
        text: "Orders arrive from four sources: email, PDF, image or Word. The platform reads them and prepares the trip, and a person checks the data before it goes out.",
      },
      {
        title: "Dispatch and fleet",
        text: "Trips, live tracking, fleet, drivers, maintenance, documents and invoices, in 16 modules. Each trip moves through 5 states, and routes come from Google Maps with 3 options to choose from.",
      },
      {
        title: "Driver app and integrations",
        text: "Drivers use the Darasoft Driver mobile app. The platform connects to GPS, tachograph, fuel card and ERP systems.",
      },
      {
        title: "The presentation website",
        text: "darasofttrans.com presents the platform in Romanian, English and Spanish, with its modules, integrations and a demo request form.",
      },
    ],
  },
  {
    slug: "pin-tiler",
    name: "Pin Tiler",
    kind: "client",
    status: "Client project",
    type: "Online store and fitting services",
    summary:
      "The online store of the sole Romanian importer of Perfect Level Master tile-levelling systems.",
    cardText: "Tile-levelling systems and tools, sold online across Romania.",
    visual: "tiles",
    ...images("pin-tiler"),
    links: [{ label: "pintiler.ro", href: "https://pintiler.ro/" }],
    client: "Pin Tiler, Dumbrăvița (Timiș)",
    role: "Design, development, content and maintenance",
    stack: ["WordPress", "WooCommerce", "Custom theme"],
    capabilities: ["Online store", "UI/UX", "Development", "Maintenance"],
    overview:
      "Pin Tiler imports Perfect Level Master tools for laying tiles and also fits tiles in Timișoara and the surrounding area. We designed and built PinTech, its online store, with a custom theme, prepared the content and look after the store after launch.",
    built: [
      {
        title: "The store",
        text: "Six product categories, from levelling systems to cleaning and storage, with product variants, favourites and a customer account.",
      },
      {
        title: "Quantity calculator",
        text: "A calculator that works out how many levelling clips a job needs, before the customer adds them to the cart.",
      },
      {
        title: "Payment and delivery",
        text: "Card payment (Visa or Mastercard) or cash on delivery, with the delivery cost shown before the order is placed.",
      },
      {
        title: "Fitting services",
        text: "A separate page with the fitting portfolio and a contact form for jobs in Timișoara and the surrounding area.",
      },
    ],
  },
  {
    slug: "bulbi-de-crini",
    name: "Bulbi de Crini",
    kind: "client",
    status: "Client project",
    type: "Online store",
    summary:
      "An online store for flower bulbs: lilies, tulips, daffodils, hyacinths, gladioli, dahlias and rose cuttings.",
    cardText: "Flower bulbs and promotional bundles, delivered across Romania.",
    visual: "botanical",
    ...images("bulbi-de-crini"),
    links: [{ label: "bulbi-de-crini.ro", href: "https://bulbi-de-crini.ro/" }],
    client: "Bulbi de Crini, Câmpulung Moldovenesc (Suceava)",
    role: "Design, development, content and maintenance",
    stack: ["WordPress", "WooCommerce"],
    capabilities: ["Online store", "UI/UX", "Development", "Maintenance"],
    overview:
      "Bulbi de Crini sells flower bulbs online across Romania. We designed and built the store, prepared the content and look after it after launch.",
    built: [
      {
        title: "The catalogue",
        text: "Ten categories, from lily bulbs to rose cuttings, plus promotional bundles that customers put together themselves.",
      },
      {
        title: "Ordering",
        text: "Card payment, free delivery for orders over 500 lei and a notice that says when today's orders ship.",
      },
      {
        title: "Customer accounts",
        text: "Accounts with Google and Facebook login, a wishlist and product comparison.",
      },
    ],
  },
  {
    slug: "eldad",
    name: "Misiunea Eldad",
    kind: "client",
    status: "Client project",
    type: "Website for a Christian ministry",
    summary:
      "The website of a Christian ministry that works in Romania and the diaspora through music, evangelism and social help.",
    cardText: "Donations, live radio and the ministry's projects, in one site.",
    visual: "media",
    ...images("eldad"),
    links: [{ label: "eldad.ro", href: "https://eldad.ro/" }],
    role: "Design, development, content and maintenance",
    stack: ["WordPress", "Elementor"],
    capabilities: ["Website", "UI/UX", "Development", "Maintenance"],
    overview:
      "Misiunea Eldad helps people in need through music, evangelism and social work, in Romania and in the diaspora. We designed and built its website, prepared the content and look after it after launch.",
    built: [
      {
        title: "Donations",
        text: "A donation page for each cause, such as food or firewood, and a link for redirecting 3.5% of income tax to the ministry.",
      },
      {
        title: "Radio and app",
        text: "A live player for Radio Eldad, and links to the ministry's mobile app on Google Play and the App Store.",
      },
      {
        title: "Media and projects",
        text: "Pages for the ministry's media, projects, media services and events.",
      },
    ],
  },
  {
    slug: "eldad-shop",
    name: "Eldad Shop",
    kind: "client",
    status: "Client project",
    type: "Online Christian bookshop",
    summary:
      "An online Christian bookshop whose sales support the work of Misiunea Eldad.",
    cardText: "Christian books and personalised leather Bibles, sold online.",
    visual: "media",
    ...images("eldad-shop"),
    links: [{ label: "eldadshop.ro", href: "https://eldadshop.ro/" }],
    role: "Design, development, content and maintenance",
    stack: ["WordPress", "WooCommerce"],
    capabilities: ["Online store", "UI/UX", "Development", "Maintenance"],
    overview:
      "Eldad Shop sells Christian books, biographies, personalised leather Bibles and Bible covers. We designed and built the store, prepared the content and look after it after launch.",
    built: [
      {
        title: "The catalogue",
        text: "Books grouped by author and by reader (families, teenagers, children), biographies, gifts, personalised leather Bibles and Bible covers.",
      },
      {
        title: "Shopping",
        text: "Search, a wishlist, product comparison, customer accounts and free delivery for orders over 300 lei.",
      },
    ],
  },
];

export const products = projects.filter(
  (project) => project.kind === "product",
);
export const clientProjects = projects.filter(
  (project) => project.kind === "client",
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
