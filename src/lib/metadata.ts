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
const content = {
  "/": [
    "DaraSoft — Custom software, digital products & AI",
    "DaraSoft designs and builds custom software, web platforms, mobile apps, AI workflows and digital products for businesses.",
  ],
  "/services": [
    "Software Development Services — DaraSoft",
    "From product strategy and UX to web, mobile, AI, quality assurance and cloud delivery. Explore DaraSoft’s nine software engineering capabilities.",
  ],
  "/solutions": [
    "Business Software Solutions — DaraSoft",
    "Software shaped around business problems: custom platforms, logistics and fleet, field operations, eCommerce, AI workflows and customer portals.",
  ],
  "/work": [
    "Selected Work — DaraSoft",
    "Explore DaraSoft’s software and product portfolio: fleet operations, custom eCommerce and web media experiences.",
  ],
  "/about": [
    "About DaraSoft — Software, Design & Engineering",
    "Meet DaraSoft’s approach to software: product strategy, design, engineering, QA, automation and infrastructure working together.",
  ],
  "/contact": [
    "Start a Project — Contact DaraSoft",
    "Tell DaraSoft about your software project. Share your goals, current setup and constraints, or contact us directly at contact@dara-soft.com.",
  ],
} as const;
export const publicPaths = [
  ...Object.keys(content),
  ...projects.map((project) => `/work/${project.slug}`),
];
export function pageMetadata(path: string, locale: Locale): Metadata {
  const t = getTranslator(locale),
    project = path.startsWith("/work/") ? getProject(path.slice(6)) : undefined;
  const page = content[path as keyof typeof content];
  if (!page && !project) return {};
  const title = project
    ? `${project.name} — ${t(project.status)} | DaraSoft`
    : t(page[0]);
  const description = project ? t(project.summary) : t(page[1]);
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
              "Software, product design and engineering — one team from idea to production.",
            )
          : description,
      type: "website",
      siteName: "DaraSoft",
      locale: localeInfo[locale].openGraph,
      alternateLocale: locales
        .filter((language) => language !== locale)
        .map((language) => localeInfo[language].openGraph),
    },
  };
}
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");
export const rootMetadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: false, follow: false },
};
export const siteViewport: Viewport = {
  themeColor: "#f7f7f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
