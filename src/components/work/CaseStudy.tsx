import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Image from "next/image";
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
  const isProduct = project.kind === "product";
  return (
    <CompanyPage route={project.slug} locale={locale}>
      <div className="portfolioPage">
        <section className="shell companyHero caseHero">
          <Link
            className="caseBack"
            href={localizedPath("/work", locale)}
            data-reveal
          >
            {t("← All work")}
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
                      <span aria-hidden="true">{"↗"}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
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
                <dt>{t(isProduct ? "Product" : "Client")}</dt>
                <dd>{t(project.client ?? project.name)}</dd>
              </div>
              <div>
                <dt>{t("Darasoft’s role")}</dt>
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
          <div className="caseNarrative">
            <div data-reveal>
              <p className="sectionMarker">{t("Overview")}</p>
              <h2 id="overview-title">{t("The project at a glance.")}</h2>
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
        <section className="caseScope" aria-labelledby="built-title">
          <div className="shell companySection">
            <div className="scopeHeading" data-reveal>
              <h2 id="built-title">{t("What we built.")}</h2>
            </div>
            <div className="scopeRows">
              {project.built.map((item) => (
                <div className="scopeRow" key={item.title} data-reveal>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {project.screens && (
          <section
            className="shell companySection caseScreens"
            aria-labelledby="screens-title"
          >
            <h2 id="screens-title" data-reveal>
              {t(
                project.screens.mobile ? "Desktop and mobile." : "The design.",
              )}
            </h2>
            <div className="caseScreensGrid">
              <figure className="screenDesktop" data-reveal>
                <div className="screenBar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <Image
                  src={project.screens.desktop}
                  alt={`${t(project.name)}: ${t("desktop version")}`}
                  width={1374}
                  height={859}
                  sizes="(max-width: 860px) 100vw, 70vw"
                />
              </figure>
              {project.screens.mobile && (
                <figure className="screenMobile" data-reveal>
                  <Image
                    src={project.screens.mobile}
                    alt={`${t(project.name)}: ${t("mobile version")}`}
                    width={390}
                    height={844}
                    sizes="(max-width: 860px) 60vw, 300px"
                  />
                </figure>
              )}
              {project.screens.page && (
                <figure className="screenPage" data-reveal>
                  <Image
                    src={project.screens.page}
                    alt={`${t(project.name)}: ${t("more of the page design")}`}
                    width={656}
                    height={1736}
                    sizes="(max-width: 860px) 80vw, 300px"
                  />
                </figure>
              )}
            </div>
          </section>
        )}
        <nav className="nextProject" aria-label={t("Next project")}>
          <div className="shell" data-reveal>
            <p className="sectionMarker">{t("Next project")}</p>
            <Link href={localizedPath(`/work/${next.slug}`, locale)}>
              <span>{t(next.name)}</span>
              <span aria-hidden="true">{"→"}</span>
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
