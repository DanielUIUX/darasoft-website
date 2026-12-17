import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import {
  CompanyPage,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { workGrid } from "@/lib/work-grid";

function projectItem(slug: string) {
  const item = workGrid.find((entry) => entry.project.slug === slug);
  if (!item) throw new Error(`Unknown project: ${slug}`);
  return item;
}

const directions = [
  { id: "web", label: "Web platforms" },
  { id: "mobile", label: "Mobile apps" },
  { id: "commerce", label: "Online stores" },
] as const;

const included = [
  {
    title: "Design",
    text: "Before writing code we map the user journeys, test the key screens as clickable prototypes and agree on a consistent interface.",
  },
  {
    title: "Testing",
    text: "We test the journeys people rely on, including the unusual cases. Manual testing finds the problems; automated tests make sure they don’t come back.",
  },
  {
    title: "Hosting",
    text: "We set up environments, automatic deployments and monitoring, plus a plan for what happens if something goes wrong.",
  },
  {
    title: "Support after launch",
    text: "We keep dependencies up to date, investigate problems and use real feedback to plan the next changes.",
  },
] as const;

export default function ServicesPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  const bulbi = projectItem("bulbi-de-crini").project;
  return (
    <CompanyPage route="services" locale={locale}>
      <section className="shell companyHero servicesHero">
        <p className="eyebrow" data-reveal>
          {t("Services")}
        </p>
        <h1 data-reveal>
          {t("What we build")}
          <br />
          <em>{t("for you.")}</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            {t(
              "Web platforms, mobile apps and online stores. Design, testing, hosting and support are part of every project.",
            )}
          </p>
          <ProjectLink locale={locale}>
            {t("Tell us what you’re building")}
          </ProjectLink>
        </div>
        <nav
          className="serviceJourney directionNav"
          aria-label={t("What we build")}
          data-reveal
        >
          {directions.map(({ id, label }) => (
            <a key={id} href={localizedPath(`#${id}`, locale)}>
              {t(label)}
              <span aria-hidden="true">{"↓"}</span>
            </a>
          ))}
        </nav>
      </section>

      <section
        className="shell companySection serviceDirection"
        id="web"
        aria-labelledby="web-title"
      >
        <div className="directionCopy" data-reveal>
          <h2 id="web-title">{t("Web platforms")}</h2>
          <p className="solutionProblem">
            {t(
              "When a company runs on spreadsheets and separate apps, keeping everyone up to date becomes a job in itself.",
            )}
          </p>
          <p>
            {t(
              "We build one shared place for records, approvals and reports, with access by role and connections to the systems you already use. It can start with a single process and grow from there.",
            )}
          </p>
          <p>
            {t(
              "We connect the software your team relies on and replace manual hand-offs with automatic steps that log what happened and flag errors.",
            )}
          </p>
          <p className="deliverable">
            {t("Web applications · APIs · Business platforms")}
          </p>
        </div>
        <div className="directionProject workGrid">
          <ProjectFeature
            item={projectItem("darasoft-transport")}
            headingLevel={3}
            locale={locale}
          />
        </div>
      </section>

      <section className="companyTint">
        <div
          className="shell companySection serviceDirection"
          id="mobile"
          aria-labelledby="mobile-title"
        >
          <div className="directionCopy" data-reveal>
            <h2 id="mobile-title">{t("Mobile apps")}</h2>
            <p className="solutionProblem">
              {t(
                "Work happens on site. Instructions and evidence need to travel with it, even when connectivity is unreliable.",
              )}
            </p>
            <p>
              {t(
                "iOS and Android apps for people who work away from a desk: taking photos, scanning, working offline and syncing later.",
              )}
            </p>
            <p className="deliverable">
              {t(
                "Native & cross-platform · Offline workflows · Device integrations",
              )}
            </p>
          </div>
          <div className="directionPhone" aria-hidden="true" data-reveal>
            <div className="directionPhoneScreen">
              <span>{t("Mobile")}</span>
              <strong>{t("Works in the field.")}</strong>
              <span>{t("Capture → Sync")}</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="shell companySection serviceDirection"
        id="commerce"
        aria-labelledby="commerce-title"
      >
        <div className="directionCopy" data-reveal>
          <h2 id="commerce-title">{t("Online stores")}</h2>
          <p className="solutionProblem">
            {t(
              "A storefront is only one part of selling online. Product data, stock, payments and fulfilment need to work together.",
            )}
          </p>
          <p>
            {t(
              "We can build customer-facing stores, tailored purchasing flows and back-office integrations, including B2B ordering where pricing and permissions depend on the account.",
            )}
          </p>
          <p className="directionAlso">
            {t("Another store we built:")}{" "}
            <Link href={localizedPath(`/work/${bulbi.slug}`, locale)}>
              {t(bulbi.name)}
              {" →"}
            </Link>
          </p>
        </div>
        <div className="directionProject workGrid">
          <ProjectFeature
            item={projectItem("pin-tiler")}
            headingLevel={3}
            locale={locale}
          />
        </div>
      </section>

      <section className="companyNavy">
        <div
          className="shell companySection includedLayout"
          id="included"
          aria-labelledby="included-title"
        >
          <h2 id="included-title" data-reveal>
            {t("Included in every project.")}
          </h2>
          <div className="includedList">
            {included.map(({ title, text }) => (
              <article key={title} data-reveal>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
              </article>
            ))}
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
