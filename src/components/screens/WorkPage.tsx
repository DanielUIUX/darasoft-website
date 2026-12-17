import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { ProjectGroups } from "@/components/work/ProjectGroups";
import "@/components/work/work.css";
import "@/components/work/work-grid.css";
export default function WorkPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <CompanyPage route="work" locale={locale}>
      <div className="portfolioPage">
        <section className="shell companyHero workHero">
          <p className="eyebrow" data-reveal>
            {t("Projects")}
          </p>
          <h1 data-reveal>
            {t("Projects")}
            <br />
            <em>{t("we’ve worked on.")}</em>
          </h1>
          <div className="companyHeroBottom" data-reveal>
            <p>
              {t(
                "Darasoft Transport, our own platform, and the websites, online stores and designs we made for clients.",
              )}
            </p>
            <a
              className="companyAction"
              href={localizedPath("#selected-projects", locale)}
            >
              {t("See the projects ")}
              <span aria-hidden="true">{"\u2193"}</span>
            </a>
          </div>
        </section>
        <section
          className="portfolioSelection"
          id="selected-projects"
          aria-label={t("Selected projects")}
        >
          <ProjectGroups locale={locale} />
        </section>
        <PageClosing
          title={t("What does your product need to do?")}
          locale={locale}
        >
          {t(
            "Bring the business context. We\u2019ll help shape the product, the interface and the engineering behind it.",
          )}
        </PageClosing>
      </div>
    </CompanyPage>
  );
}
