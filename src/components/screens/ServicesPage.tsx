import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import {
  CompanyPage,
  InterfaceFlow,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";
export default function ServicesPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <CompanyPage route="services" locale={locale}>
      <section className="shell companyHero servicesHero">
        <p className="eyebrow" data-reveal>
          {t("Services")}
        </p>
        <h1 data-reveal>
          {t("What we can")}
          <br />
          <em>{t("do for you.")}</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            {t(
              "We can take a project from the first idea to maintenance after launch, or step in for a single stage.",
            )}
          </p>
          <ProjectLink locale={locale}>
            {t("Tell us what you\u2019re building")}
          </ProjectLink>
        </div>
        <nav
          className="serviceJourney"
          aria-label={t("Service stages")}
          data-reveal
        >
          {[
            ["Strategy", "consulting"],
            ["Design", "design"],
            ["Engineering", "web"],
            ["Testing", "qa"],
            ["Launch", "cloud"],
            ["Improve", "support"],
          ].map(([label, id], index) => (
            <a key={id} href={localizedPath(`#${id}`, locale)}>
              <span>
                {"0"}
                {index + 1}
              </span>
              {t(label)}
              <span aria-hidden="true">{"\u2197"}</span>
            </a>
          ))}
        </nav>
      </section>

      <section
        className="shell companySection serviceDiscovery"
        aria-labelledby="discovery-title"
      >
        <div className="sectionMarker" data-reveal>
          {t("01 / Planning")}
        </div>
        <h2 id="discovery-title" data-reveal>
          {t("Decide what to build")}
          <br />
          {t("before building it.")}
        </h2>
        <div className="discoveryColumns">
          <article id="consulting" data-reveal>
            <h3>{t("Technology Consulting")}</h3>
            <p>
              {t(
                "We look at your processes, constraints and existing systems, then recommend what to build, what to connect and what to leave as it is.",
              )}
            </p>
            <ul>
              <li>{t("Discovery and scope definition")}</li>
              <li>{t("Architecture and technical reviews")}</li>
              <li>{t("Roadmaps and implementation priorities")}</li>
            </ul>
          </article>
          <article id="design" data-reveal>
            <h3>{t("UI/UX & Product Design")}</h3>
            <p>
              {t(
                "Before writing code we map the user journeys, test the key screens as clickable prototypes and agree on a consistent interface.",
              )}
            </p>
            <ul>
              <li>{t("User flows and wireframes")}</li>
              <li>{t("Interactive prototypes")}</li>
              <li>{t("Interface design and design systems")}</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="companyWhite">
        <div className="shell companySection engineeringLayout">
          <div data-reveal>
            <p className="sectionMarker">{t("02 / Development")}</p>
            <h2>
              {t("Web, mobile")}
              <br />
              {t("or both.")}
            </h2>
            <p className="companyIntro">
              {t(
                "For people working at a desk, on a phone or out in the field.",
              )}
            </p>
          </div>
          <div className="engineeringVisual" data-reveal>
            <InterfaceFlow
              label={t("Product workspace")}
              steps={[
                "Plan the workflow",
                "Build the interface",
                "Connect the systems",
              ]}
              locale={locale}
            />
            <div className="mobileOutline">
              <span>{t("Mobile")}</span>
              <strong>{t("Works in the field.")}</strong>
              <span>{t("Capture \u2192 Sync")}</span>
            </div>
          </div>
          <article id="web" data-reveal>
            <h3>{t("Web Development")}</h3>
            <p>
              {t(
                "Business platforms, client portals and web apps built around your processes, with proper permissions, APIs and data models.",
              )}
            </p>
            <p className="deliverable">
              {t("Web applications \u00B7 APIs \u00B7 Business platforms")}
            </p>
          </article>
          <article id="mobile" data-reveal>
            <h3>{t("Mobile App Development")}</h3>
            <p>
              {t(
                "iOS and Android apps for people who work away from a desk: taking photos, scanning, working offline and syncing later.",
              )}
            </p>
            <p className="deliverable">
              {t(
                "Native & cross-platform \u00B7 Offline workflows \u00B7 Device integrations",
              )}
            </p>
          </article>
        </div>
      </section>

      <section className="companyNavy">
        <div className="shell companySection automationLayout">
          <div data-reveal>
            <p className="sectionMarker">{t("03 / Automation")}</p>
            <h2>
              {t("Less copying data")}
              <br />
              {t("from one place to another.")}
            </h2>
            <p className="companyIntro">
              {t(
                "We connect the tools your team already uses, so information gets where it’s needed without being retyped.",
              )}
            </p>
          </div>
          <div className="stackedServices">
            <article id="ai" data-reveal>
              <h3>{t("AI & Machine Learning")}</h3>
              <p>
                {t(
                  "We use AI for specific jobs: pulling data out of documents, finding the right file or preparing a decision for a person to check. We also plan how the results are checked and where the data goes.",
                )}
              </p>
              <p className="deliverable">
                {t(
                  "Document processing \u00B7 Knowledge assistants \u00B7 Model integration",
                )}
              </p>
            </article>
            <article id="integrations" data-reveal>
              <h3>{t("Integrations & Automation")}</h3>
              <p>
                {t(
                  "We connect the software your team relies on and replace manual hand-offs with automatic steps that log what happened and flag errors.",
                )}
              </p>
              <p className="deliverable">
                {t(
                  "Third-party APIs \u00B7 System integrations \u00B7 Workflow automation",
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="shell companySection releaseLayout">
        <div data-reveal>
          <p className="sectionMarker">{t("04 / Testing and launch")}</p>
          <h2>
            {t("Tested before")}
            <br />
            {t("it goes live.")}
          </h2>
        </div>
        <article id="qa" data-reveal>
          <h3>{t("Quality Assurance & Testing")}</h3>
          <p>
            {t(
              "We test the journeys people rely on, including the unusual cases. Manual testing finds the problems; automated tests make sure they don’t come back.",
            )}
          </p>
          <ul>
            <li>{t("Functional and regression testing")}</li>
            <li>{t("Automated checks for critical journeys")}</li>
            <li>{t("Accessibility and performance checks")}</li>
          </ul>
        </article>
        <article id="cloud" data-reveal>
          <h3>{t("DevOps & Cloud Infrastructure")}</h3>
          <p>
            {t(
              "We set up environments, automatic deployments and monitoring, plus a plan for what happens if something goes wrong.",
            )}
          </p>
          <ul>
            <li>{t("Cloud architecture and environments")}</li>
            <li>{t("CI/CD and release workflows")}</li>
            <li>{t("Monitoring, backups and recovery planning")}</li>
          </ul>
        </article>
      </section>

      <section className="companySupport">
        <div className="shell companySection" id="support" data-reveal>
          <p className="sectionMarker">{t("05 / After launch")}</p>
          <h2>{t("Maintenance & Support")}</h2>
          <div className="supportBody">
            <p>
              {t(
                "We keep dependencies up to date, investigate problems and use real feedback to plan the next changes.",
              )}
            </p>
            <Link
              className="companyAction"
              href={localizedPath("/solutions", locale)}
            >
              {t("See solutions by industry ")}
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
          </div>
        </div>
      </section>
      <PageClosing
        title={t("Need a whole team, or one missing skill?")}
        locale={locale}
      >
        {t(
          "Tell us where you are today, what needs to change and what your team already has in place.",
        )}
      </PageClosing>
    </CompanyPage>
  );
}
