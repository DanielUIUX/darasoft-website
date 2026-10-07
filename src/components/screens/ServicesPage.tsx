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
          {t("Services / From idea to production")}
        </p>
        <h1 data-reveal>
          {t("Good software.")}
          <br />
          <em>{t("Every step of the way.")}</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            {t(
              "Start with a business problem. Shape the right product. Build, test and keep improving it with one engineering partner.",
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
          {t("01 / Find the right starting point")}
        </div>
        <h2 id="discovery-title" data-reveal>
          {t("Clarity before")}
          <br />
          {t("complexity.")}
        </h2>
        <div className="discoveryColumns">
          <article id="consulting" data-reveal>
            <h3>{t("Technology Consulting")}</h3>
            <p>
              {t(
                "Turn an open brief into a practical delivery plan. We examine the workflows, constraints and existing systems before recommending what to build, connect or leave alone.",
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
                "Make the product understandable before writing the application. Map the user journey, test the key interactions and give the delivery team a consistent interface language.",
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
            <p className="sectionMarker">{t("02 / Build the product")}</p>
            <h2>
              {t("One product.")}
              <br />
              {t("The right interfaces.")}
            </h2>
            <p className="companyIntro">
              {t(
                "A shared foundation for the people using your software at a desk, on a phone or out in the field.",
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
              <strong>{t("Work on the move.")}</strong>
              <span>{t("Capture \u2192 Sync")}</span>
            </div>
          </div>
          <article id="web" data-reveal>
            <h3>{t("Web Development")}</h3>
            <p>
              {t(
                "Custom business platforms, customer portals and web applications built around your processes. We connect the interface to dependable APIs, permissions and data models.",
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
                "iOS and Android applications that fit how people actually work. From camera capture to offline workflows, the experience should make sense beyond a desktop browser.",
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
            <p className="sectionMarker">{t("03 / Connect the work")}</p>
            <h2>
              {t("Less copying.")}
              <br />
              {t("More continuity.")}
            </h2>
            <p className="companyIntro">
              {t(
                "Give information a clear path between people, tools and decisions.",
              )}
            </p>
          </div>
          <div className="stackedServices">
            <article id="ai" data-reveal>
              <h3>{t("AI & Machine Learning")}</h3>
              <p>
                {t(
                  "Apply AI where it has a defined job: extracting information, finding relevant documents or helping a person review a decision. We plan evaluation, data handling and human oversight alongside the feature.",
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
                  "Connect the software your team already relies on. Replace repeated manual handoffs with traceable workflows, clear error handling and data that stays consistent between systems.",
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
          <p className="sectionMarker">{t("04 / Test, then release")}</p>
          <h2>
            {t("Ready means more")}
            <br />
            {t("than finished.")}
          </h2>
        </div>
        <article id="qa" data-reveal>
          <h3>{t("Quality Assurance & Testing")}</h3>
          <p>
            {t(
              "Test the journeys people depend on, including the awkward edge cases. Combine hands-on testing with automation to protect existing behavior as the product changes.",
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
              "Make delivery repeatable and production easier to operate. Establish environments, deployment pipelines and monitoring with a clear plan for recovery.",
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
          <p className="sectionMarker">{t("05 / Keep improving")}</p>
          <h2>{t("Maintenance & Support")}</h2>
          <div className="supportBody">
            <p>
              {t(
                "Launch starts a new phase. Keep dependencies current, investigate issues and use real feedback to decide what comes next. We help turn an evolving product into a manageable, ongoing engineering effort.",
              )}
            </p>
            <Link
              className="companyAction"
              href={localizedPath("/solutions", locale)}
            >
              {t("Explore business solutions ")}
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
          </div>
        </div>
      </section>
      <PageClosing
        title={t("A full product team. Or the expertise you\u2019re missing.")}
        locale={locale}
      >
        {t(
          "Tell us where you are today, what needs to change and what your team already has in place.",
        )}
      </PageClosing>
    </CompanyPage>
  );
}
