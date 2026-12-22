import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { DesktopScroll } from "@/components/home/DesktopScroll";
import "@/components/home/homepage-refinement.css";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomepageMotion } from "@/components/home/HomepageMotion";
import { Hero } from "@/components/home/Hero";
import { ClientMarquee } from "@/components/work/ClientMarquee";
import { partnerLogos } from "@/lib/company";
import { clientProjects, designProjects } from "@/lib/projects";
import { Services } from "@/components/home/Services";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Partnership } from "@/components/home/Partnership";
import { Process } from "@/components/home/Process";
import { StructuredData } from "@/components/pages/StructuredData";
import { organizationData, websiteData } from "@/lib/structured-data";
import { Contact } from "@/components/home/Contact";
export default function HomePage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <>
      <a className="skipLink" href={localizedPath("#main", locale)}>
        {t("Skip to content")}
      </a>
      <div className="scrollProgress" id="scrollProgress" aria-hidden="true" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <StructuredData items={[organizationData(locale), websiteData()]} />
        <Hero locale={locale} />
        <section aria-label={t("Clients and partners")}>
          <ClientMarquee
            built={clientProjects}
            designed={designProjects}
            partners={partnerLogos}
            locale={locale}
          />
        </section>
        <SelectedWork locale={locale} />
        <Services locale={locale} />
        <Process locale={locale} />
        <Partnership locale={locale} />
        <Contact locale={locale} />
      </main>
      <SiteFooter locale={locale} />
      <HomepageMotion />
      <DesktopScroll />
    </>
  );
}
