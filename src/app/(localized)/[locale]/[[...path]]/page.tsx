import { notFound } from "next/navigation";
import { isLocale, locales, defaultLocale } from "@/lib/i18n";
import { pageMetadata, publicPaths } from "@/lib/metadata";
import { getProject } from "@/lib/projects";
import { getServicePage } from "@/lib/service-pages";
import { CaseStudy } from "@/components/work/CaseStudy";
import HomePage from "@/components/screens/HomePage";
import PricingPage from "@/components/screens/PricingPage";
import ServiceDetailPage from "@/components/screens/ServiceDetailPage";
import ServicesPage from "@/components/screens/ServicesPage";
import WorkPage from "@/components/screens/WorkPage";
import AboutPage from "@/components/screens/AboutPage";
import ContactPage from "@/components/screens/ContactPage";
import {
  CookiesPage,
  PrivacyPage,
  TermsPage,
} from "@/components/screens/LegalPage";
const pages = {
  "/": HomePage,
  "/services": ServicesPage,
  "/pricing": PricingPage,
  "/work": WorkPage,
  "/about": AboutPage,
  "/contact": ContactPage,
  "/privacy": PrivacyPage,
  "/cookies": CookiesPage,
  "/terms": TermsPage,
};
type Props = { params: Promise<{ locale: string; path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales
    .filter((locale) => locale !== defaultLocale)
    .flatMap((locale) =>
      publicPaths.map((path) => ({
        locale,
        path: path === "/" ? [] : path.slice(1).split("/"),
      })),
    );
}
export async function generateMetadata({ params }: Props) {
  const { locale, path = [] } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata("/" + path.join("/"), locale);
}
export default async function Route({ params }: Props) {
  const { locale, path = [] } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();
  const pathname = "/" + path.join("/");
  const Page = pages[pathname as keyof typeof pages];
  if (Page) return <Page locale={locale} />;
  const service =
    path.length === 2 && path[0] === "services"
      ? getServicePage(path[1])
      : undefined;
  if (service) return <ServiceDetailPage service={service} locale={locale} />;
  const project =
    path.length === 2 && path[0] === "work" ? getProject(path[1]) : undefined;
  if (!project) notFound();
  return <CaseStudy project={project} locale={locale} />;
}
