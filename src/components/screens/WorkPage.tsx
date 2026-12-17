import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { workGrid } from "@/lib/work-grid";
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
                "A fleet management concept, two online stores and a media website. The descriptions are short for now; full case studies will follow.",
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
          className="shell portfolioSelection workGrid"
          id="selected-projects"
          aria-label={t("Selected projects")}
        >
          {workGrid.map((item) => (
            <ProjectFeature
              key={item.project.slug}
              item={item}
              locale={locale}
            />
          ))}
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
