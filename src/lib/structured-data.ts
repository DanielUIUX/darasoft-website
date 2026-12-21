import { company } from "./company";
import { enquiryAddress } from "./enquiry";
import { localizedPath, type Locale } from "./i18n";
import { origin } from "./metadata";
import type { Project } from "./projects";
import type { PricedOffer } from "./pricing";
import type { Question } from "./service-pages";
import { socialLinks } from "./social";
import { getTranslator } from "./translations";

/**
 * Facts about the company and its pages in the schema.org format that search
 * engines and AI assistants read. Only what the pages themselves show.
 */
const absolute = (path: string, locale: Locale) =>
  new URL(localizedPath(path, locale), origin).href;
const organizationId = `${new URL(origin).origin}/#organization`;
const provider = {
  "@type": "Organization",
  "@id": organizationId,
  name: "Darasoft",
  url: origin,
};

export function organizationData(locale: Locale) {
  const t = getTranslator(locale);
  return {
    ...provider,
    legalName: company.name,
    taxID: company.taxId,
    description: t(
      "Darasoft creates web and mobile apps, websites and online stores for companies: design, development, hosting and support, from one team in Romania.",
    ),
    logo: new URL("/brand/darasoft-logo.png", origin).href,
    image: new URL("/brand/share.jpg", origin).href,
    email: enquiryAddress,
    telephone: company.phone.href.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Valea Borcutului 154",
      addressRegion: "Bistrița-Năsăud",
      postalCode: "425302",
      addressCountry: "RO",
    },
    sameAs: socialLinks.map((link) => link.href),
    brand: {
      "@type": "Brand",
      name: "Darasoft Transport",
      description: t(
        "Our own software for transport companies (TMS): orders, trips, fleet, drivers and documents in one place, with a mobile app for drivers.",
      ),
      url: "https://darasofttrans.com/",
    },
  };
}

export function websiteData() {
  return {
    "@type": "WebSite",
    "@id": `${new URL(origin).origin}/#website`,
    name: "Darasoft",
    url: origin,
    inLanguage: ["en", "ro"],
    publisher: { "@id": organizationId },
  };
}

export function serviceData(
  service: { name: string; description: string; path: string },
  locale: Locale,
) {
  return {
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: absolute(service.path, locale),
    provider,
  };
}

/** A price from the Pricing page: a starting price, or one per hour or month. */
export function priceData(offer: PricedOffer, locale: Locale) {
  const text = offer.text[locale];
  return {
    ...serviceData(
      { name: text.name, description: text.summary, path: "/pricing" },
      locale,
    ),
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type":
          offer.unit === "from"
            ? "PriceSpecification"
            : "UnitPriceSpecification",
        priceCurrency: "EUR",
        valueAddedTaxIncluded: true,
        ...(offer.unit === "from"
          ? { minPrice: offer.amount }
          : {
              price: offer.amount,
              unitCode: offer.unit === "hour" ? "HUR" : "MON",
            }),
      },
    },
  };
}

export function questionsData(questions: readonly Question[], locale: Locale) {
  return {
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function projectData(project: Project, locale: Locale) {
  const t = getTranslator(locale);
  return {
    "@type": "CreativeWork",
    name: t(project.name),
    description: t(project.summary),
    url: absolute(`/work/${project.slug}`, locale),
    ...(project.cover && { image: new URL(project.cover, origin).href }),
    ...(project.links && { sameAs: project.links.map((link) => link.href) }),
    creator: provider,
  };
}

export function breadcrumbData(
  trail: readonly { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path, locale),
    })),
  };
}
