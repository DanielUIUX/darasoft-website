export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  /**
   * "product": built and sold by Darasoft. "client": designed and built for a
   * client. "design": design work only, with no link to the live site.
   */
  kind: "product" | "client" | "design";
  status: "Darasoft product" | "Client project" | "Design project";
  /** Shown in the homepage selection. */
  featured?: boolean;
  type: string;
  summary: string;
  /** Replaces the usual browser tab title and description in search results. */
  search?: { title: string; description: string };
  /** Title of the overview section, written for this project. */
  headline: string;
  /** Short line used on the project cards. */
  cardText: string;
  /** Fallback illustration, used only when there is no cover image. */
  visual: "transport" | "tiles" | "botanical" | "media";
  /** Card image, 4:3 (1600 × 1200 px), in public/work/. */
  cover?: string;
  /** Wide image for the top of the case study, 2:1. Falls back to cover. */
  hero?: string;
  /** Real screenshots shown on the case study page. */
  /** Desktop screenshot, plus a phone screenshot or the full page design. */
  screens?: { desktop: string; mobile?: string; page?: string };
  links?: readonly ProjectLink[];
  /** Client logo for the scrolling band on the About page, in public/clients/. */
  logo?: {
    src: string;
    width: number;
    height: number;
    /** The logo has white parts (text) that disappear on a light band. */
    light?: boolean;
  };
  client?: string;
  role: string;
  stack?: readonly string[];
  capabilities: readonly string[];
  overview: string;
  problem?: string;
  approach?: string;
  /**
   * `screen`: a phone screenshot of that part of the site, in public/work/.
   * When every row has one, the phone next to the list follows the rows.
   */
  built: readonly { title: string; text: string; screen?: string }[];
};

const images = (slug: string) => ({
  cover: `/work/${slug}-cover.jpg`,
  screens: {
    desktop: `/work/${slug}-desktop.jpg`,
    mobile: `/work/${slug}-mobile.jpg`,
  },
});

const designImages = (slug: string) => ({
  cover: `/work/${slug}-cover.jpg`,
  screens: {
    desktop: `/work/${slug}-desktop.jpg`,
    page: `/work/${slug}-page.jpg`,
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
    search: {
      title: "Darasoft Transport: Software for Transport Companies",
      description:
        "Our own software for transport companies (TMS): orders, trips, fleet, drivers and documents in one place, with a mobile app for drivers.",
    },
    headline: "One place for orders, trips and the fleet.",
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
    logo: { src: "/clients/pin-tiler.svg", width: 300, height: 103 },
    featured: true,
    name: "Pin Tiler",
    kind: "client",
    status: "Client project",
    type: "Online store and fitting services",
    summary:
      "The online store of the sole Romanian importer of Perfect Level Master tile-levelling systems.",
    headline: "A store where customers work out what they need.",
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
        screen: "/work/pin-tiler-screen-1.jpg",
      },
      {
        title: "Quantity calculator",
        text: "A calculator that works out how many levelling clips a job needs, before the customer adds them to the cart.",
        screen: "/work/pin-tiler-screen-2.jpg",
      },
      {
        title: "Payment and delivery",
        text: "Card payment (Visa or Mastercard) or cash on delivery, with the delivery cost shown before the order is placed.",
        screen: "/work/pin-tiler-screen-3.jpg",
      },
      {
        title: "Fitting services",
        text: "A separate page with the fitting portfolio and a contact form for jobs in Timișoara and the surrounding area.",
        screen: "/work/pin-tiler-screen-4.jpg",
      },
    ],
  },
  {
    slug: "bulbi-de-crini",
    logo: { src: "/clients/bulbi-de-crini.png", width: 320, height: 320 },
    featured: true,
    name: "Bulbi de Crini",
    kind: "client",
    status: "Client project",
    type: "Online store",
    summary:
      "An online store for flower bulbs: lilies, tulips, daffodils, hyacinths, gladioli, dahlias and rose cuttings.",
    headline: "Ten kinds of bulbs, and bundles customers build themselves.",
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
        screen: "/work/bulbi-de-crini-screen-1.jpg",
      },
      {
        title: "Ordering",
        text: "Card payment, free delivery for orders over 500 lei and a notice that says when today's orders ship.",
        screen: "/work/bulbi-de-crini-screen-2.jpg",
      },
      {
        title: "Customer accounts",
        text: "Accounts with Google and Facebook login, a wishlist and product comparison.",
        screen: "/work/bulbi-de-crini-screen-3.jpg",
      },
    ],
  },
  {
    slug: "eldad",
    logo: { src: "/clients/eldad.png", width: 400, height: 329 },
    name: "Misiunea Eldad",
    kind: "client",
    status: "Client project",
    type: "Website for a Christian ministry",
    summary:
      "The website of a Christian ministry that works in Romania and the diaspora through music, evangelism and social help.",
    headline: "Donations, radio and projects, in one place.",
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
        screen: "/work/eldad-screen-1.jpg",
      },
      {
        title: "Radio and app",
        text: "A live player for Radio Eldad, and links to the ministry's mobile app on Google Play and the App Store.",
        screen: "/work/eldad-screen-2.jpg",
      },
      {
        title: "Media and projects",
        text: "Pages for the ministry's media, projects, media services and events.",
        screen: "/work/eldad-screen-3.jpg",
      },
    ],
  },
  {
    slug: "eldad-shop",
    logo: { src: "/clients/eldad-shop.png", width: 500, height: 122 },
    name: "Eldad Shop",
    kind: "client",
    status: "Client project",
    type: "Online Christian bookshop",
    summary:
      "An online Christian bookshop whose sales support the work of Misiunea Eldad.",
    headline: "A bookshop whose sales support a ministry.",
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
        screen: "/work/eldad-shop-screen-1.jpg",
      },
      {
        title: "Shopping",
        text: "Search, a wishlist, product comparison, customer accounts and free delivery for orders over 300 lei.",
        screen: "/work/eldad-shop-screen-2.jpg",
      },
    ],
  },
  {
    slug: "terrapav",
    logo: { src: "/clients/terrapav.jpg", width: 450, height: 480 },
    name: "Terrapav",
    kind: "client",
    status: "Client project",
    featured: true,
    type: "Presentation website for a concrete products maker",
    summary:
      "The website of a maker of paving stones, concrete blocks and curbs from Ciprian Porumbescu, Suceava.",
    headline: "From paving stones to an offer request, in a few clicks.",
    cardText: "Paving stones, blocks and curbs, with quick offer requests.",
    visual: "tiles",
    ...images("terrapav"),
    links: [{ label: "terrapav.ro", href: "https://terrapav.ro/" }],
    client: "TerraPav, Ciprian Porumbescu (Suceava)",
    role: "Design and development",
    stack: ["WordPress"],
    capabilities: ["Website", "UI/UX", "Development"],
    overview:
      "TerraPav makes paving stones, concrete blocks and curbs in Ciprian Porumbescu, Suceava. We designed and built its presentation website.",
    built: [
      {
        title: "The products",
        text: "The range of paving stones, concrete blocks and curbs, with photos of finished work.",
        screen: "/work/terrapav-screen-1.jpg",
      },
      {
        title: "Offer requests",
        text: "Buttons for requesting an offer that lead straight to the contact details: phone, email and address.",
        screen: "/work/terrapav-screen-2.jpg",
      },
      {
        title: "How they work",
        text: "A three-step section that explains how the company works with its clients.",
        screen: "/work/terrapav-screen-3.jpg",
      },
    ],
  },
  {
    slug: "blueberrycurrant",
    logo: { src: "/clients/blueberrycurrant.png", width: 402, height: 109 },
    name: "BlueberryCurrant",
    kind: "client",
    status: "Client project",
    type: "Website for a frozen berry supplier",
    summary:
      "The English website of a supplier of IQF frozen and fresh berries for food processors across Europe.",
    headline: "A supplier website written for industrial buyers.",
    cardText: "Frozen and fresh berries for industrial buyers across Europe.",
    visual: "botanical",
    ...images("blueberrycurrant"),
    links: [
      { label: "blueberrycurrant.com", href: "https://blueberrycurrant.com/" },
    ],
    role: "Design and development",
    stack: ["WordPress"],
    capabilities: ["Website", "UI/UX", "Development"],
    overview:
      "Blueberry Currant Export supplies IQF frozen and fresh blueberries and currants to food processing, juice and manufacturing companies across Europe, for wholesale and industrial buyers only. We designed and built its website in English.",
    built: [
      {
        title: "The catalogue",
        text: "Frozen and fresh products, packed in 10, 15 and 20 kg cartons and on pallets.",
        screen: "/work/blueberrycurrant-screen-1.jpg",
      },
      {
        title: "Quote requests",
        text: "Buttons for requesting a quote across the site, with a custom offer promised within 24 hours.",
        screen: "/work/blueberrycurrant-screen-2.jpg",
      },
      {
        title: "For industrial buyers",
        text: "Pages that explain who the company supplies and where its products are used, plus answers to common questions.",
        screen: "/work/blueberrycurrant-screen-3.jpg",
      },
    ],
  },
  {
    slug: "kriptomat",
    logo: {
      src: "/clients/kriptomat.png",
      width: 143,
      height: 23,
      light: true,
    },
    name: "Kriptomat",
    kind: "design",
    status: "Design project",
    featured: true,
    type: "Website design for a crypto platform",
    summary:
      "The design of a presentation website for a platform where people buy, sell and store cryptocurrencies.",
    headline: "Crypto, explained for people buying it the first time.",
    cardText:
      "A dark website for a crypto platform, made for first-time buyers.",
    visual: "media",
    ...designImages("kriptomat"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Web design"],
    overview:
      "Kriptomat lets people buy, sell and manage digital assets. We designed its presentation website: a dark interface aimed at people buying crypto for the first time, with the web and mobile apps shown side by side.",
    built: [
      {
        title: "The home page",
        text: "Prices for the main coins, the app on phone and desktop, and buttons to start or download the app.",
      },
      {
        title: "First steps",
        text: "Sections that explain how to start in three steps and what the platform offers: a wallet, rewards and secure storage.",
      },
    ],
  },
  {
    slug: "storytimes",
    logo: { src: "/clients/storytimes.png", width: 141, height: 28 },
    name: "StoryTimes",
    kind: "design",
    status: "Design project",
    type: "Design for a personalised children's books store",
    summary:
      "The design of an online store where parents order books in which their child is the hero, illustrated with AI.",
    headline: "A store where the child becomes the hero of the book.",
    cardText: "Personalised children's books, illustrated with AI.",
    visual: "media",
    ...designImages("storytimes"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Online store"],
    overview:
      "StoryTimes turns photos of a child into the illustrations of a storybook, delivered as a printable PDF. We designed its online store.",
    built: [
      {
        title: "The product page",
        text: "A preview of the book, the price, details about delivery and size, and secure payment.",
      },
      {
        title: "How it works",
        text: "Three steps: upload photos, let the AI create the illustrations, receive the book by email.",
      },
    ],
  },
  {
    slug: "homebag",
    logo: { src: "/clients/homebag.png", width: 113, height: 24 },
    name: "HomeBag",
    kind: "design",
    status: "Design project",
    type: "Property listing platform design",
    summary:
      "The design of a real estate platform with property listings, filters and a page for each property.",
    headline: "Listings that are quick to filter and compare.",
    cardText: "Property listings with filters, for a real estate agency.",
    visual: "media",
    ...designImages("homebag"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Web platform"],
    overview:
      "HomeBag is a real estate agency that sells and manages properties. We designed its web platform for desktop and mobile.",
    built: [
      {
        title: "The listings",
        text: "A property grid with filters by region, type and price, and a page for each property with a photo gallery, price and amenities.",
      },
      {
        title: "The agency",
        text: "Sections for the agency's services, client reviews and a contact form.",
      },
    ],
  },
  {
    slug: "aventage-travel",
    logo: { src: "/clients/aventage-travel.png", width: 172, height: 13 },
    name: "Aventage Travel",
    kind: "design",
    status: "Design project",
    type: "Travel agency website design",
    summary:
      "The design of a website for a travel agency, with tours, destinations and a booking search.",
    headline: "A travel website that starts with the search.",
    cardText: "Tours, destinations and a booking search for a travel agency.",
    visual: "media",
    ...designImages("aventage-travel"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Web design"],
    overview:
      "Aventage Travel is a travel agency. We designed its website, from the booking search on the home page to the tours, partners and client reviews.",
    built: [
      {
        title: "The booking search",
        text: "A search on the home page for departure, destination, dates, guests and cabin class.",
      },
      {
        title: "Tours and trust",
        text: "Featured tours with prices, the agency's partners, its advantages and client reviews.",
      },
    ],
  },
  {
    slug: "skillforgehub",
    logo: { src: "/clients/skillforgehub.png", width: 165, height: 20 },
    name: "SkillForgeHub",
    kind: "design",
    status: "Design project",
    type: "Online learning platform design",
    summary:
      "The design of an online learning platform with courses, instructors and memberships.",
    headline: "Courses, instructors and plans, easy to compare.",
    cardText: "Courses, instructors and memberships for an online school.",
    visual: "media",
    ...designImages("skillforgehub"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Web platform"],
    overview:
      "SkillForgeHub is an online learning platform. We designed its website, for desktop and mobile.",
    built: [
      {
        title: "The courses",
        text: "Course categories, course cards with price and rating, and instructor profiles.",
      },
      {
        title: "Memberships",
        text: "Monthly and yearly membership plans, with a discount for paying yearly.",
      },
    ],
  },
  {
    slug: "luxury-watch",
    logo: { src: "/clients/luxury-watch.png", width: 152, height: 18 },
    name: "Luxury Watch",
    kind: "design",
    status: "Design project",
    type: "Online watch store design",
    summary: "The design of an online store for premium watches.",
    headline: "A watch store where the photos do the selling.",
    cardText: "An online store for premium watches, built around the photos.",
    visual: "media",
    ...designImages("luxury-watch"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Online store"],
    overview:
      "We designed an online store for premium watches, built around large product photos, for desktop and mobile.",
    built: [
      {
        title: "The catalogue",
        text: "Product cards with price and rating, separate lists for men and women, and a featured collection.",
      },
      {
        title: "Offers",
        text: "Promotions, discount codes and shopping benefits on the home page.",
      },
    ],
  },
  {
    slug: "pc-generations",
    logo: {
      src: "/clients/pc-generations.svg",
      width: 127,
      height: 14,
      light: true,
    },
    name: "PC Generations",
    kind: "design",
    status: "Design project",
    type: "Electronics store design",
    summary:
      "The design of an online store for laptops, phones, tablets and gadgets.",
    headline: "Electronics, organised so shoppers find them fast.",
    cardText: "Laptops, phones and gadgets, in a dark online store.",
    visual: "media",
    ...designImages("pc-generations"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Online store"],
    overview:
      "PC Generations sells laptops, smartphones, tablets and gadgets online. We designed its store.",
    built: [
      {
        title: "Navigation",
        text: "Categories for gaming, office, mobile, gadgets and components, plus best sellers and promotions.",
      },
      {
        title: "Product cards",
        text: "Cards with the price, the discount and a quick add-to-cart button.",
      },
    ],
  },
  {
    slug: "furniture-shop",
    name: "Furniture Shop",
    kind: "design",
    status: "Design project",
    type: "Furniture store design",
    summary: "The design of an online furniture store, organised by room.",
    headline: "Furniture shown in the rooms it belongs in.",
    cardText: "Furniture collections, shown in furnished rooms.",
    visual: "media",
    ...designImages("furniture-shop"),
    role: "UI/UX design",
    capabilities: ["UI/UX", "Online store"],
    overview:
      "We designed an online furniture store for desktop and mobile, where the products are shown in furnished rooms.",
    built: [
      {
        title: "The rooms",
        text: "Room photos with markers on each piece of furniture, such as the sofa, the table or the chair.",
      },
      {
        title: "Collections",
        text: "Collections by room and by style, from tables to bedrooms.",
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
export const designProjects = projects.filter(
  (project) => project.kind === "design",
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/**
 * Projects to suggest at the end of a case study: the next ones of the same
 * kind first (a store after a store, a design after a design), then others.
 */
export function getRelatedProjects(slug: string, count = 2) {
  const index = projects.findIndex((project) => project.slug === slug);
  const current = projects[index];
  const after = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const sameKind = after.filter((project) => project.kind === current?.kind);
  const others = after.filter((project) => project.kind !== current?.kind);
  return [...sameKind, ...others].slice(0, count);
}
