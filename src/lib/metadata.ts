import { getTranslator } from "./translations";
import type { Metadata, Viewport } from "next";
import {
  localizedPath,
  locales,
  localeInfo,
  defaultLocale,
  type Locale,
} from "./i18n";
import { projects, getProject } from "./projects";
import { getServicePage, servicePages } from "./service-pages";
const content = {
  "/": [
    "Darasoft | Custom Software and App Development",
    "Darasoft creates web and mobile apps, websites and online stores for companies: design, development, hosting and support, from one team in Romania.",
  ],
  "/services": [
    "Services: Web, Mobile, Stores and Design | Darasoft",
    "Web platforms, mobile apps, online stores and UI/UX design for companies. See what we build, real projects and how a project runs until launch.",
  ],
  "/pricing": [
    "Pricing: Websites, Online Stores and Apps | Darasoft",
    "Websites from €1,000, online stores from €1,300, design at €45 per hour and maintenance at €200 per month, VAT included. See what each price covers.",
  ],
  "/work": [
    "Projects | Darasoft",
    "Darasoft Transport, our own TMS platform, and the websites, online stores and designs we made for clients such as Pin Tiler, Terrapav, Bulbi de Crini and Kriptomat.",
  ],
  "/about": [
    "About Darasoft | Software, Design & Engineering",
    "Darasoft is a software company in Romania. Read how we work, from the first conversation to design, development, testing and support.",
  ],
  "/contact": [
    "Contact Darasoft | Start a Project",
    "Tell Darasoft about your software project. Share your goals, current setup and constraints, or contact us directly at contact@dara-soft.com.",
  ],
  "/privacy": [
    "Privacy Policy | Darasoft",
    "What personal data Darasoft receives through this site, what we use it for and what your rights are under the GDPR.",
  ],
  "/cookies": [
    "Cookie Policy | Darasoft",
    "Which cookies the Darasoft site uses, which ones need your consent and how to change your choice at any time.",
  ],
  "/terms": [
    "Terms and Conditions | Darasoft",
    "The rules for using the Darasoft site: who we are, what the site offers and which law applies.",
  ],
} as const;
const shareImage = "/brand/share.jpg";
export const publicPaths = [
  ...Object.keys(content),
  ...servicePages.map((service) => `/services/${service.slug}`),
  ...projects.map((project) => `/work/${project.slug}`),
];
export function pageMetadata(path: string, locale: Locale): Metadata {
  const t = getTranslator(locale),
    project = path.startsWith("/work/") ? getProject(path.slice(6)) : undefined,
    service = path.startsWith("/services/")
      ? getServicePage(path.slice(10))?.text[locale]
      : undefined;
  const page = content[path as keyof typeof content];
  if (!page && !project && !service) return {};
  const title = project
    ? project.search
      ? t(project.search.title)
      : `${project.name}: ${t(project.status)} | Darasoft`
    : (service?.metaTitle ?? t(page[0]));
  const summary = project ? t(project.summary) : "";
  const description = project?.search
    ? t(project.search.description)
    : project
      ? // Short summaries get the card text too, so search results say enough.
        summary.length < 70
        ? `${summary} ${t(project.cardText)}`
        : summary
      : (service?.metaDescription ?? t(page[1]));
  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(path, locale),
      languages: Object.fromEntries([
        ...locales.map((language) => [language, localizedPath(path, language)]),
        ["x-default", localizedPath(path, defaultLocale)],
      ]),
    },
    openGraph: {
      title,
      description:
        path === "/"
          ? t(
              "Web platforms, mobile apps and online stores, designed, built and maintained by one team in Romania.",
            )
          : description,
      type: "website",
      siteName: "Darasoft",
      locale: localeInfo[locale].openGraph,
      alternateLocale: locales
        .filter((language) => language !== locale)
        .map((language) => localeInfo[language].openGraph),
      images: [
        project?.cover
          ? { url: project.cover, width: 1600, height: 1200, alt: project.name }
          : { url: shareImage, width: 1200, height: 630, alt: "Darasoft" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [project?.cover ?? shareImage],
    },
  };
}
// The production address wins over the per-deployment URL, so canonical links
// and share images point at the live site, not at one build.
export const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
/** Search engines may index the site only at its own address. */
export const isLive =
  new URL(origin).hostname === "dara-soft.com" &&
  process.env.VERCEL_ENV !== "preview";
export const rootMetadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: isLive, follow: isLive },
};
export const siteViewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
