import { getTranslator } from "@/lib/translations";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { type Locale, localizedPath } from "@/lib/i18n";
import { BackToTop } from "@/components/navigation/BackToTop";
import { CookieSettingsButton } from "@/components/navigation/CookieConsent";
import { company } from "@/lib/company";
import { servicePath } from "@/lib/service-pages";
import { SocialLinks } from "@/components/social/SocialLinks";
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
              alt={t("Darasoft")}
            />
          </div>
          <p className="footerDescriptor">
            {t(
              "Web platforms \u00B7 Mobile apps \u00B7 Online stores \u00B7 UI/UX design",
            )}
          </p>
          <address className="footerCompany">
            <strong>{company.name}</strong>
            <span>
              {t("Tax ID (CUI)")} {company.taxId}
              {" \u00B7 "}
              {t("Trade Register no.")} {company.registration}
            </span>
            <span>
              {t(
                "Registered office: Valea Borcutului 154, Bistri\u021Ba-N\u0103s\u0103ud county, 425302, Romania",
              )}
            </span>
          </address>
          <h2 className="footerLead">
            {t("Have a project in mind? Write to us.")}
          </h2>
          <Link
            className="cta ctaLight footerCta"
            href={localizedPath(contactHref, locale)}
          >
            {t("Start a project ")}
            <span>{"\u2192"}</span>
          </Link>
        </div>
        <div className="footerCols">
          <div className="footerCol">
            <span>{t("Explore")}</span>
            <Link href={localizedPath("/services", locale)}>
              {t("Services")}
            </Link>
            <Link href={localizedPath("/pricing", locale)}>{t("Pricing")}</Link>
            <Link href={localizedPath("/work", locale)}>{t("Work")}</Link>
            <Link href={localizedPath("/work/darasoft-transport", locale)}>
              {"Darasoft Transport"}
            </Link>
            <Link href={localizedPath("/about", locale)}>{t("About")}</Link>
            <Link href={localizedPath(contactHref, locale)}>
              {t("Contact")}
            </Link>
          </div>
          <div className="footerCol">
            <span>{t("Capabilities")}</span>
            <Link href={localizedPath(servicePath("web"), locale)}>
              {t("Web platforms")}
            </Link>
            <Link href={localizedPath(servicePath("mobile"), locale)}>
              {t("Mobile apps")}
            </Link>
            <Link href={localizedPath(servicePath("commerce"), locale)}>
              {t("Online stores")}
            </Link>
            <Link href={localizedPath(servicePath("design"), locale)}>
              {t("UI/UX design")}
            </Link>
            <Link href={localizedPath("/services#included", locale)}>
              {t("Testing, hosting and maintenance")}
            </Link>
          </div>
          <div className="footerCol">
            <span>{t("Contact")}</span>
            <a href={localizedPath("mailto:contact@dara-soft.com", locale)}>
              {t("contact@dara-soft.com")}
            </a>
            <a href={company.phone.href}>{company.phone.label}</a>
            <a href={localizedPath("https://check8ge.com/", locale)}>
              {t("Check8ge \u2197")}
            </a>
            <p>{t("Romania \u00B7 Europe \u00B7 Remote")}</p>
            <SocialLinks
              label={t("Darasoft on social media")}
              tone="dark"
              className="footerSocial"
            />
          </div>
        </div>
      </div>
      <nav className="shell footerLegal" aria-label={t("Legal")}>
        <Link href={localizedPath("/privacy", locale)}>
          {t("Privacy policy")}
        </Link>
        <Link href={localizedPath("/cookies", locale)}>
          {t("Cookie policy")}
        </Link>
        <Link href={localizedPath("/terms", locale)}>
          {t("Terms and conditions")}
        </Link>
        <CookieSettingsButton />
      </nav>
      <div className="shell footerBottom">
        <div className="footerStatus">
          <i></i>
          <span>{t("Made in Romania by the Darasoft team.")}</span>
        </div>
        <div className="footerLinks">
          <LanguageSwitcher className="footerLanguages" />
          <span>{t("\u00A9 2026 Darasoft")}</span>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
