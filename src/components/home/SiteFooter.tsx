import { getTranslator } from "@/lib/translations";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { type Locale, localizedPath } from "@/lib/i18n";
import { MotionControl } from "./MotionControl";
import { Ticker } from "./TickerTrack";
import Link from "next/link";
import Image from "next/image";
export function SiteFooter({
  contactHref = "/contact",
  locale = "en",
}: {
  contactHref?: string;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <footer className="footer">
      <div className="shell footerTop">
        <div className="footerBrand">
          <div className="footerLogoPlate">
            <Image
              className="footerLogo"
              src="/brand/darasoft-logo-on-dark.png"
              sizes="(max-width: 560px) 178px, (max-width: 860px) 190px, 205px"
              width={470}
              height={114}
              alt={t("DaraSoft")}
            />
          </div>
          <p className="footerDescriptor">
            {t(
              "Software engineering \u00B7 Product design \u00B7 AI & automation",
            )}
          </p>
          <h2 className="footerLead">
            {t("One team from first idea to production.")}
          </h2>
          <Link
            className="cta ctaLight footerCta"
            href={localizedPath(contactHref, locale)}
          >
            {t("Start a project ")}
            <span>{"\u2197"}</span>
          </Link>
        </div>
        <div className="footerCols">
          <div className="footerCol">
            <span>{t("Explore")}</span>
            <Link href={localizedPath("/services", locale)}>
              {t("Services")}
            </Link>
            <Link href={localizedPath("/solutions", locale)}>
              {t("Solutions")}
            </Link>
            <Link href={localizedPath("/work", locale)}>{t("Work")}</Link>
            <Link href={localizedPath("/about", locale)}>{t("About")}</Link>
            <Link href={localizedPath(contactHref, locale)}>
              {t("Contact")}
            </Link>
          </div>
          <div className="footerCol">
            <span>{t("Capabilities")}</span>
            <Link href={localizedPath("/services#web", locale)}>
              {t("Web Development")}
            </Link>
            <Link href={localizedPath("/services#mobile", locale)}>
              {t("Mobile Apps")}
            </Link>
            <Link href={localizedPath("/services#design", locale)}>
              {t("UI / UX")}
            </Link>
            <Link href={localizedPath("/services#ai", locale)}>
              {t("AI & Automation")}
            </Link>
            <Link href={localizedPath("/services#qa", locale)}>
              {t("QA & Cloud")}
            </Link>
          </div>
          <div className="footerCol">
            <span>{t("Contact")}</span>
            <a href={localizedPath("mailto:contact@dara-soft.com", locale)}>
              {t("contact@dara-soft.com")}
            </a>
            <a href={localizedPath("https://check8ge.com/", locale)}>
              {t("Check8ge \u2197")}
            </a>
            <p>{t("Romania \u00B7 Europe \u00B7 Remote")}</p>
          </div>
        </div>
      </div>
      <div
        className="footerSignal"
        role="region"
        aria-label={t("DaraSoft capabilities")}
        tabIndex={0}
      >
        <Ticker
          trackClass="footerSignalTrack"
          setClass="footerSignalSet"
          items={[
            <strong key="brand">{t("DARASOFT")}</strong>,
            "SOFTWARE",
            "PRODUCT DESIGN",
            "ENGINEERING",
            "QA",
            "CLOUD",
            "AI",
            "AUTOMATION",
          ].map(t)}
        />
      </div>
      <div className="shell footerBottom">
        <div className="footerStatus">
          <i></i>
          <span>
            {t("Software, design and technology \u2014 built together.")}
          </span>
        </div>
        <div className="footerLinks">
          <a href={localizedPath("#top", locale)}>{t("\u2191 Top")}</a>
          <LanguageSwitcher className="footerLanguages" />
          <span>{t("DaraSoft SRL \u00B7 Romania")}</span>
          <span>{t("\u00A9 2026 DaraSoft")}</span>
          <MotionControl />
        </div>
      </div>
    </footer>
  );
}
