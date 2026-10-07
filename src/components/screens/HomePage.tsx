import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { DesktopScroll } from "@/components/home/DesktopScroll";
import "@/components/home/homepage-refinement.css";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomepageMotion } from "@/components/home/HomepageMotion";
import { CapabilityRibbon, DeliveryRail } from "@/components/home/Ticker";
import { Hero } from "@/components/home/Hero";
import { Positioning } from "@/components/home/Positioning";
import { Services } from "@/components/home/Services";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Partnership } from "@/components/home/Partnership";
import { Process } from "@/components/home/Process";
import { About } from "@/components/home/About";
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
      <div className="topSignal" aria-hidden="true" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <CapabilityRibbon locale={locale} />
        <Positioning locale={locale} />
        <Services locale={locale} />
        <DeliveryRail locale={locale} />
        <SelectedWork locale={locale} />
        <Partnership locale={locale} />
        <Process locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <SiteFooter locale={locale} />
      <HomepageMotion />
      <DesktopScroll />
    </>
  );
}
