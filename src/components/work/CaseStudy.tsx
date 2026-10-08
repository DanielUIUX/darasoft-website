import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { getNextProject, type Project } from "@/lib/projects";
import { ProjectVisual } from "./ProjectVisual";
import "./work.css";
export function CaseStudy({
  project,
  locale = "en",
}: {
  project: Project;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const next = getNextProject(project.slug);
  return (
    <CompanyPage route={project.slug} locale={locale}>
      <div className="portfolioPage">
        <section className="shell companyHero caseHero">
          <Link
            className="caseBack"
            href={localizedPath("/work", locale)}
            data-reveal
          >
            {t("\u2190 All work")}
          </Link>
          <p className="eyebrow" data-reveal>
            {t(project.status)}
          </p>
          <h1 data-reveal>{t(project.name)}</h1>
          <div className="caseHeroSummary" data-reveal>
            <p>{t(project.type)}</p>
            <p>{t(project.summary)}</p>
          </div>
        </section>
        <div className="shell caseMainVisual" data-reveal>
          <ProjectVisual project={project} detail locale={locale} />
        </div>
        <section
          className="shell caseOverview companySection"
          aria-labelledby="overview-title"
        >
          <aside
            className="caseFacts"
            aria-label={t("Project facts")}
            data-reveal
          >
            <dl>
              <div>
                <dt>{t("Project")}</dt>
                <dd>{t(project.name)}</dd>
              </div>
              <div>
                <dt>{t("Format")}</dt>
                <dd>{t(project.status)}</dd>
              </div>
              {project.role && (
                <div>
                  <dt>{t("Darasoft\u2019s role")}</dt>
                  <dd>{t(project.role)}</dd>
                </div>
              )}
              {project.stack && (
                <div>
                  <dt>{t("Technology")}</dt>
                  <dd>{t(project.stack.map(t).join(" · "))}</dd>
                </div>
              )}
            </dl>
          </aside>
          <div className="caseNarrative">
            <div data-reveal>
              <p className="sectionMarker">{t("Overview")}</p>
              <h2 id="overview-title">
                {t(
                  project.problem
                    ? "A connected view of fleet operations."
                    : "The project at a glance.",
                )}
              </h2>
              <p>{t(project.overview)}</p>
            </div>
            {project.problem && (
              <div data-reveal>
                <h3>{t("The business problem")}</h3>
                <p>{t(project.problem)}</p>
              </div>
            )}
            {project.approach && (
              <div data-reveal>
                <h3>{t("Our approach")}</h3>
                <p>{t(project.approach)}</p>
              </div>
            )}
          </div>
        </section>
        {project.built && (
          <section className="caseScope">
            <div className="shell companySection">
              <div className="scopeHeading" data-reveal>
                <p className="sectionMarker">{t("The product scope")}</p>
                <h2>
                  {t("From daily operations")}
                  <br />
                  {t("to a planning perspective.")}
                </h2>
                <p>{t("Areas represented in the platform concept.")}</p>
              </div>
              <div className="scopeRows">
                {project.built.map((item, i) => (
                  <div className="scopeRow" key={item.title} data-reveal>
                    <span>
                      {"0"}
                      {i + 1}
                    </span>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {project.decisions && (
          <section className="shell companySection decisionLayout">
            <div data-reveal>
              <p className="sectionMarker">{t("UX / Product decisions")}</p>
              <h2>
                {t("Give each kind")}
                <br />
                {t("of work its place.")}
              </h2>
              <div
                className="productAreas"
                aria-label={t("Related product areas")}
              >
                <span>{t("Operations")}</span>
                <i aria-hidden="true">{"\u2194"}</i>
                <span>{t("Records")}</span>
                <i aria-hidden="true">{"\u2194"}</i>
                <span>{t("Planning")}</span>
              </div>
            </div>
            <div>
              {project.decisions.map((item) => (
                <div className="decision" key={item.title} data-reveal>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="caseCapabilities">
          <div className="shell" data-reveal>
            <h2>{t("Key capabilities")}</h2>
            <ul>
              {project.capabilities.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell companySection outcomeLayout" data-reveal>
          <p className="sectionMarker">
            {t(
              project.outcome
                ? "Outcome / Concept stage"
                : "Case study in preparation",
            )}
          </p>
          <h2>
            {t(
              project.outcome
                ? "A product direction.\nA clear scope."
                : "A closer look\nis on the way.",
            )}
          </h2>
          <p>
            {t(
              project.outcome ??
                "This is a project preview. A detailed delivery narrative, verified product screenshots and any confirmed outcomes can be added here when available.",
            )}
          </p>
        </section>
        <nav className="nextProject" aria-label={t("Next project")}>
          <div className="shell" data-reveal>
            <p className="sectionMarker">{t("Next project")}</p>
            <Link href={localizedPath(`/work/${next.slug}`, locale)}>
              <span>{t(next.name)}</span>
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
            <p>{t(next.type)}</p>
          </div>
        </nav>
        <PageClosing title={t("Have a product in mind?")} locale={locale}>
          {t("Tell us about the work your software needs to support.")}
        </PageClosing>
      </div>
    </CompanyPage>
  );
}
