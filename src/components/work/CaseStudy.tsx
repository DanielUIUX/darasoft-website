import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { StructuredData } from "@/components/pages/StructuredData";
import { breadcrumbData, projectData } from "@/lib/structured-data";
import { getRelatedProjects, type Project } from "@/lib/projects";
import { workGrid } from "@/lib/work-grid";
import { ProjectFeature } from "./ProjectFeature";
import { CaseScroll, type CapturedPage } from "./CaseScroll";
import { ProjectVisual } from "./ProjectVisual";
import { ScopeScreens } from "./ScopeScreens";
import pageTiles from "@/lib/work-pages.json";
import "./work-grid.css";
import "./project-card.css";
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
  const related = getRelatedProjects(project.slug).map((item) =>
    workGrid.find((entry) => entry.project.slug === item.slug)!,
  );
  const isProduct = project.kind === "product";
  const isDesign = project.kind === "design";
  const desktop = project.screens?.desktop;
  /** Full-page captures exist for the sites that are live. */
  const captured = (pageTiles as Record<string, CapturedPage | undefined>)[
    project.slug
  ];
  const side = project.screens?.mobile ?? project.screens?.page;
  /** One phone screen per row: the phone then follows the list. */
  const rowScreens = project.built.every((item) => item.screen)
    ? project.built.map((item) => ({
        src: item.screen!,
        title: t(item.title),
      }))
    : undefined;
  return (
    <CompanyPage route={project.slug} locale={locale}>
      <StructuredData
        items={[
          projectData(project, locale),
          breadcrumbData(
            [
              { name: "Darasoft", path: "/" },
              { name: t("Projects"), path: "/work" },
              { name: t(project.name), path: `/work/${project.slug}` },
            ],
            locale,
          ),
        ]}
      />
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
            <div>
              <p>{t(project.summary)}</p>
              {project.links && (
                <div className="caseLinks">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="companyAction"
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.label}
                      <span aria-hidden="true">{"\u2197"}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="shell caseMainVisual" data-reveal>
          {captured ? (
            <CaseScroll
              page={captured}
              alt={`${t(project.name)}: ${t("desktop version")}`}
              mobileAlt={`${t(project.name)}: ${t("mobile version")}`}
              address={project.links?.[0]?.label}
            />
          ) : desktop ? (
            <figure className="caseBrowser">
              <div className="screenBar" aria-hidden="true">
                <i />
                <i />
                <i />
                {project.links?.[0] && <span>{project.links[0].label}</span>}
              </div>
              <Image
                src={desktop}
                alt={`${t(project.name)}: ${t("desktop version")}`}
                width={1389}
                height={868}
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
              />
            </figure>
          ) : (
            <ProjectVisual project={project} detail locale={locale} />
          )}
        </div>

        <section
          className="shell caseOverview companySection"
          aria-labelledby="overview-title"
        >
          <div className="caseNarrative">
            <div data-reveal>
              <p className="sectionMarker">{t("Overview")}</p>
              <h2 id="overview-title">{t(project.headline)}</h2>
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
          <aside
            className="caseFacts"
            aria-label={t("Project facts")}
            data-reveal
          >
            <dl>
              <div>
                <dt>{t(isProduct ? "Product" : "Client")}</dt>
                <dd>{t(project.client ?? project.name)}</dd>
              </div>
              <div>
                <dt>{t("Darasoft\u2019s role")}</dt>
                <dd>{t(project.role)}</dd>
              </div>
              {project.stack && (
                <div>
                  <dt>{t("Technology")}</dt>
                  <dd>{t(project.stack.map(t).join(" · "))}</dd>
                </div>
              )}
              {project.links && (
                <div>
                  <dt>{t("Website")}</dt>
                  <dd>
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener"
                      >
                        {link.label}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </section>

        <section className="caseScope" aria-labelledby="built-title">
          <div
            className={`shell companySection caseScopeGrid${side || rowScreens ? "" : " caseScopeSolo"}`}
          >
            <div>
              <div className="scopeHeading" data-reveal>
                <h2 id="built-title">
                  {t(isDesign ? "What we designed." : "What we built.")}
                </h2>
              </div>
              <div className="scopeRows">
                {project.built.map((item) => (
                  <div
                    className="scopeRow"
                    key={item.title}
                    data-reveal
                    data-scope-row={rowScreens ? "" : undefined}
                  >
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.text)}</p>
                  </div>
                ))}
              </div>
            </div>
            {rowScreens ? (
              <ScopeScreens screens={rowScreens} name={t(project.name)} />
            ) : side ? (
              <figure
                className={
                  project.screens?.mobile ? "screenMobile" : "screenPage"
                }
                data-reveal
              >
                <Image
                  src={side}
                  alt={`${t(project.name)}: ${t(
                    project.screens?.mobile
                      ? "mobile version"
                      : "more of the page design",
                  )}`}
                  width={project.screens?.mobile ? 390 : 656}
                  height={project.screens?.mobile ? 844 : 1736}
                  sizes="(max-width: 860px) 70vw, 320px"
                />
              </figure>
            ) : null}
          </div>
        </section>

        <section className="caseMore" aria-labelledby="more-title">
          <div className="projectGroupHead" data-reveal>
            <h2 id="more-title">{t("More projects")}</h2>
            <p>{t("Similar work, picked for you.")}</p>
          </div>
          <div className="workGrid projectGrid">
            {related.map((item) => (
              <ProjectFeature
                key={item.project.slug}
                item={item}
                headingLevel={3}
                locale={locale}
              />
            ))}
          </div>
        </section>

        <PageClosing title={t("Have a product in mind?")} locale={locale}>
          {t("Tell us about the work your software needs to support.")}
        </PageClosing>
      </div>
    </CompanyPage>
  );
}
