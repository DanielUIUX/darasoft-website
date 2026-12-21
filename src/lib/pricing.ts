import type { Locale } from "./i18n";
import type { Question } from "./service-pages";

/**
 * Prices, confirmed by Darasoft on 21 December 2026, VAT included. Change an
 * amount here and it changes on the page, in the answers and for Google.
 */
export const prices = {
  website: 1000,
  store: 1300,
  designHour: 45,
  maintenanceMonth: 200,
} as const;

const euro = (amount: number, locale: Locale) =>
  locale === "ro"
    ? `${amount.toLocaleString("de-DE")} €`
    : `€${amount.toLocaleString("en-US")}`;

type Unit = "from" | "hour" | "month";
export type PricedOffer = {
  /** Value of `/contact?service=`, to preselect the project type. */
  service: string;
  amount: number;
  unit: Unit;
  text: Record<
    Locale,
    {
      name: string;
      summary: string;
      /** Shown under the amount: what it covers and what is priced apart. */
      note?: string;
      includes: readonly string[];
      for: string;
    }
  >;
};

export function priceLabel(offer: PricedOffer, locale: Locale) {
  const amount = euro(offer.amount, locale);
  const labels = {
    ro: { from: ["de la", ""], hour: ["", "/ oră"], month: ["", "/ lună"] },
    en: { from: ["from", ""], hour: ["", "/ hour"], month: ["", "/ month"] },
  } as const;
  const [before, after] = labels[locale][offer.unit];
  return { before, amount, after };
}

export const pricedOffers: readonly PricedOffer[] = [
  {
    service: "web",
    amount: prices.website,
    unit: "from",
    text: {
      ro: {
        name: "Site de prezentare",
        summary: "În WordPress sau cu cod scris de la zero.",
        note: "Prețul e pentru WordPress. Cu cod scris de la zero, în funcție de proiect.",
        includes: [
          "Design personalizat, pentru desktop și telefon",
          "Până la 5 pagini: acasă, despre noi, servicii, contact",
          "Formular de contact, hartă și linkuri spre rețelele sociale",
          "Optimizare SEO de bază",
          "Optimizare pentru încărcare rapidă",
          "Instruire, ca să-ți poți modifica singur site-ul",
        ],
        for: "Firme locale și prestatori de servicii",
      },
      en: {
        name: "Company website",
        summary: "In WordPress or with code written from scratch.",
        note: "The price is for WordPress. With code written from scratch, it depends on the project.",
        includes: [
          "Custom design, for desktop and phone",
          "Up to 5 pages: home, about, services, contact",
          "Contact form, map and links to your social networks",
          "Basic SEO",
          "Optimised to load fast",
          "Training, so you can change the site yourself",
        ],
        for: "Local companies and service providers",
      },
    },
  },
  {
    service: "commerce",
    amount: prices.store,
    unit: "from",
    text: {
      ro: {
        name: "Magazin online",
        summary: "În WooCommerce sau cu cod scris de la zero.",
        note: "Prețul e pentru WooCommerce. Cu cod scris de la zero, în funcție de proiect.",
        includes: [
          "Design personalizat, pentru desktop și telefon",
          "Până la 30 de produse adăugate de noi",
          "Plată cu cardul și ramburs",
          "Setarea livrării",
          "Optimizare SEO de bază pentru produse",
          "Instruire pentru administrarea magazinului",
        ],
        for: "Firme care vor să vândă online",
      },
      en: {
        name: "Online store",
        summary: "In WooCommerce or with code written from scratch.",
        note: "The price is for WooCommerce. With code written from scratch, it depends on the project.",
        includes: [
          "Custom design, for desktop and phone",
          "Up to 30 products added by us",
          "Card payment and cash on delivery",
          "Delivery setup",
          "Basic SEO for products",
          "Training on how to run the store",
        ],
        for: "Companies that want to sell online",
      },
    },
  },
  {
    service: "design",
    amount: prices.designHour,
    unit: "hour",
    text: {
      ro: {
        name: "Design UI/UX și consultanță",
        summary: "Pentru un produs nou sau unul existent.",
        includes: [
          "Analiza unui site sau a unei aplicații existente",
          "Schițe și prototipuri pe care poți da click",
          "Îmbunătățirea traseelor care îi încurcă pe utilizatori",
          "Recomandări clare despre ce merită schimbat",
        ],
        for: "Reproiectări și produse digitale noi",
      },
      en: {
        name: "UI/UX design and consulting",
        summary: "For a new product or an existing one.",
        includes: [
          "A review of an existing website or app",
          "Wireframes and clickable prototypes",
          "Better journeys where users get lost",
          "Clear recommendations on what is worth changing",
        ],
        for: "Redesigns and new digital products",
      },
    },
  },
  {
    service: "improve",
    amount: prices.maintenanceMonth,
    unit: "month",
    text: {
      ro: {
        name: "Mentenanță",
        summary: "Pentru un site sau o aplicație care e deja live.",
        note: "Abonament separat, nu este inclus în prețul proiectului.",
        includes: [
          "Actualizări regulate",
          "Monitorizarea securității",
          "Copii de siguranță lunare",
          "Optimizarea vitezei",
          "Repararea erorilor și modificări mici",
          "Suport tehnic",
        ],
        for: "Firme care nu vor să se ocupe singure de partea tehnică",
      },
      en: {
        name: "Maintenance",
        summary: "For a website or app that is already live.",
        note: "A separate subscription, not included in the project price.",
        includes: [
          "Regular updates",
          "Security monitoring",
          "Monthly backups",
          "Speed optimisation",
          "Bug fixes and small changes",
          "Technical support",
        ],
        for: "Companies that don’t want to handle the technical side",
      },
    },
  },
];

export const quotedOffers: readonly {
  /** Page with the details, when there is one. */
  path?: string;
  text: Record<Locale, { name: string; text: string }>;
}[] = [
  {
    path: "/services/web-platforms",
    text: {
      ro: {
        name: "Platforme web și site-uri la comandă",
        text: "Platforme interne, portaluri pentru clienți sau site-uri care au nevoie de mai mult decât un site în WordPress.",
      },
      en: {
        name: "Custom web platforms and websites",
        text: "Internal platforms, client portals or websites that need more than a WordPress site.",
      },
    },
  },
  {
    path: "/services/online-stores",
    text: {
      ro: {
        name: "Magazine online la comandă",
        text: "Pentru multe produse, prețuri diferite pe client sau legături cu programele tale interne.",
      },
      en: {
        name: "Custom online stores",
        text: "For many products, prices that differ by client or connections to your internal software.",
      },
    },
  },
  {
    path: "/services/mobile-apps",
    text: {
      ro: {
        name: "Aplicații mobile",
        text: "Pentru iOS și Android, de la idee și design până la lansare.",
      },
      en: {
        name: "Mobile apps",
        text: "For iOS and Android, from the idea and design to launch.",
      },
    },
  },
  {
    text: {
      ro: {
        name: "Branding",
        text: "La cerere: logo, culori, fonturi și un ghid scurt despre cum le folosești.",
      },
      en: {
        name: "Branding",
        text: "On request: logo, colours, fonts and a short guide on how to use them.",
      },
    },
  },
];

type PricingText = {
  title: string;
  lead: string;
  vat: string;
  includes: string;
  for: string;
  action: string;
  quotedTitle: string;
  quotedLead: string;
  details: string;
  ask: string;
  questions: readonly Question[];
};
export const pricingText: Record<Locale, PricingText> = {
  ro: {
    title: "Prețuri.",
    lead: "De aici pornim pentru cele mai cerute proiecte. Costul final îl primești într-o propunere scrisă, înainte să începem.",
    vat: "Toate prețurile includ TVA.",
    includes: "Ce include",
    for: "Potrivit pentru",
    action: "Cere o ofertă",
    quotedTitle: "Preț în funcție de proiect.",
    quotedLead:
      "Aici costul depinde de ce trebuie să facă produsul. Discutăm întâi, apoi primești propunerea.",
    details: "Vezi detalii",
    ask: "Întreabă-ne",
    questions: [
      {
        question: "Ce poate schimba prețul?",
        answer:
          "Numărul de pagini sau de produse, funcțiile speciale, legăturile cu alte programe și cât conținut pregătim noi. Toate apar în propunere, cu costul lor.",
      },
      {
        question: "WordPress sau cod scris de la zero?",
        answer:
          "Designul e personalizat în ambele variante. WordPress e potrivit când vrei un site sau un magazin pe care să îl administrezi ușor. Codul propriu merită când ai nevoie de funcții pe care WordPress nu le face bine. Îți spunem ce ți se potrivește înainte de ofertă.",
      },
      {
        question: "Mentenanța este inclusă în prețul proiectului?",
        answer:
          "Nu, este un abonament separat, pe care îl alegi dacă vrei să ne ocupăm noi de produs după lansare.",
      },
      {
        question: "Cum se face plata?",
        answer:
          "Etapele de plată se stabilesc în contract, în funcție de proiect. Înainte să începem lucrul se plătește întotdeauna un avans.",
      },
      {
        question: "Prețurile includ TVA?",
        answer: "Da, toate prețurile de pe această pagină includ TVA.",
      },
      {
        question:
          "Ce se întâmplă dacă am nevoie de mai multe pagini sau produse?",
        answer:
          "Se poate. Prețurile de pornire acoperă până la 5 pagini pentru un site și până la 30 de produse pentru un magazin. Pentru mai mult, calculăm diferența în propunere.",
      },
    ],
  },
  en: {
    title: "Pricing.",
    lead: "These are the starting points for the projects we are asked for most. You get the final cost in a written proposal, before we start.",
    vat: "All prices include VAT.",
    includes: "What it includes",
    for: "Good for",
    action: "Ask for a quote",
    quotedTitle: "Priced per project.",
    quotedLead:
      "Here the cost depends on what the product has to do. We talk first, then you get the proposal.",
    details: "See details",
    ask: "Ask us",
    questions: [
      {
        question: "What can change the price?",
        answer:
          "The number of pages or products, special features, connections to other software and how much of the content we prepare. They all appear in the proposal, with their cost.",
      },
      {
        question: "WordPress or code written from scratch?",
        answer:
          "The design is custom either way. WordPress fits when you want a website or store that is easy to manage. Custom code is worth it when you need features WordPress doesn’t do well. We tell you which one suits you before the quote.",
      },
      {
        question: "Is maintenance included in the project price?",
        answer:
          "No, it is a separate subscription, which you choose if you want us to look after the product after launch.",
      },
      {
        question: "How does payment work?",
        answer:
          "The payment stages are set in the contract, depending on the project. An advance is always paid before we start work.",
      },
      {
        question: "Do the prices include VAT?",
        answer: "Yes, all prices on this page include VAT.",
      },
      {
        question: "What if I need more pages or products?",
        answer:
          "That works too. The starting prices cover up to 5 pages for a website and up to 30 products for a store. For more, we work out the difference in the proposal.",
      },
    ],
  },
};

/** Sentences used in the answers on the service pages. */
export const priceSentence = (
  key: "website" | "store" | "design" | "maintenance",
  locale: Locale,
) =>
  ({
    ro: {
      website: `Un site de prezentare în WordPress, cu până la 5 pagini, pornește de la ${euro(prices.website, "ro")}, TVA inclus.`,
      store: `Un magazin în WordPress, cu până la 30 de produse, pornește de la ${euro(prices.store, "ro")}, TVA inclus.`,
      design: `Lucrăm cu ${euro(prices.designHour, "ro")} pe oră, TVA inclus.`,
      maintenance: `Mentenanța costă ${euro(prices.maintenanceMonth, "ro")} pe lună, TVA inclus.`,
    },
    en: {
      website: `A WordPress website with up to 5 pages starts at ${euro(prices.website, "en")}, VAT included.`,
      store: `A WordPress store with up to 30 products starts at ${euro(prices.store, "en")}, VAT included.`,
      design: `We charge ${euro(prices.designHour, "en")} per hour, VAT included.`,
      maintenance: `Maintenance costs ${euro(prices.maintenanceMonth, "en")} per month, VAT included.`,
    },
  })[locale][key];
