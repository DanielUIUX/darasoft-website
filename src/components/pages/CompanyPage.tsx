import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomepageMotion } from "@/components/home/HomepageMotion";
import { DesktopScroll } from "@/components/home/DesktopScroll";
import "@/components/home/homepage-refinement.css";
import "./company-pages.css";
export function CompanyPage({
  children,
  route,
  locale = "en",
}: {
  children: ReactNode;
  route: string;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <>
      <a className="skipLink" href={localizedPath("#main", locale)}>
        {t("Skip to content")}
      </a>
      <div className="scrollProgress" id="scrollProgress" aria-hidden="true" />
      <div className="topSignal" aria-hidden="true" />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="companyPage">
        {t(children)}
      </main>
      <SiteFooter locale={locale} />
      <HomepageMotion key={route} />
      <DesktopScroll />
    </>
  );
}
export function ProjectLink({
  children = "Start a project",
  locale = "en",
}: {
  children?: ReactNode;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <Link className="companyAction" href={localizedPath("/#contact", locale)}>
      {t(children)} <span aria-hidden="true">{"\u2197"}</span>
    </Link>
  );
}
export function PageClosing({
  title,
  children,
  locale = "en",
}: {
  title: string;
  children: ReactNode;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <section className="shell companyClosing" data-reveal>
      <p className="eyebrow">{t("A useful next step")}</p>
      <h2>{t(title)}</h2>
      <div>
        <p>{t(children)}</p>
        <ProjectLink locale={locale} />
      </div>
    </section>
  );
}
export function InterfaceFlow({
  label,
  steps,
  locale = "en",
}: {
  label: string;
  steps: readonly string[];
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <div
      className="companyInterface"
      role="img"
      aria-label={`${t(label)}: ${steps.map(t).join(t(" to "))}`}
    >
      <div className="interfaceBar" aria-hidden="true">
        <span>{t(label)}</span>
        <span>{"\u2197"}</span>
      </div>
      <ol aria-hidden="true">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="interfaceIndex">
              {"0"}
              {index + 1}
            </span>
            <strong>{t(step)}</strong>
            <span>{"\u2192"}</span>
          </li>
        ))}
      </ol>
      <div className="interfaceBaseline" aria-hidden="true" />
    </div>
  );
}
