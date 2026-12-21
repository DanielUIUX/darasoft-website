import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import {
  CompanyPage,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { Questions } from "@/components/pages/Questions";
import { StructuredData } from "@/components/pages/StructuredData";
import { generalQuestions, servicePath } from "@/lib/service-pages";
import { questionsData } from "@/lib/structured-data";
import { workGrid } from "@/lib/work-grid";
import { processSteps } from "@/lib/process-steps";

function projectItem(slug: string) {
  const item = workGrid.find((entry) => entry.project.slug === slug);
  if (!item) throw new Error(`Unknown project: ${slug}`);
  return item;
}

const services = [
  {
    id: "web",
    label: "Web platforms",
    text: "One place for your team’s records, approvals and reports.",
  },
  {
    id: "mobile",
    label: "Mobile apps",
    text: "iOS and Android apps for people who work away from a desk.",
  },
  {
    id: "commerce",
    label: "Online stores",
    text: "Stores where product data, stock and payments work together.",
  },
  {
    id: "design",
    label: "UI/UX design",
    text: "Interfaces designed on their own, ready for any development team.",
  },
] as const;

/** Design-only projects shown as examples in the UI/UX section. */
const designExamples = [
  "kriptomat",
  "storytimes",
  "homebag",
  "skillforgehub",
] as const;

/**
 * Screenshot of the Darasoft Driver app (390 × 844), in public/work/.
 * Until there is one, the mobile section shows a text card instead.
 */
const driverAppScreen: string | null = null;

const steps = processSteps;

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
    title: "Maintenance",
    text: "After launch we can keep the product up to date, fix problems and make small changes, through a separate monthly subscription.",
  },
] as const;

export default function ServicesPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  const bulbi = projectItem("bulbi-de-crini").project;
  const transport = projectItem("darasoft-transport").project;
  return (
    <CompanyPage route="services" locale={locale}>
      <StructuredData
        items={[questionsData(generalQuestions[locale], locale)]}
      />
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
              "Web platforms, mobile apps, online stores and UI/UX design. Testing and launch are part of every project, and maintenance is a separate subscription.",
            )}
          </p>
          <ProjectLink locale={locale}>
            {t("Tell us what you’re building")}
          </ProjectLink>
        </div>
        <nav className="serviceCards" aria-label={t("Our services")}>
          {services.map(({ id, label, text }, index) => (
            <a
              key={id}
              href={localizedPath(`#${id}`, locale)}
              className="serviceCard"
              data-reveal
            >
              <span className="serviceCardNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{t(label)}</strong>
              <span className="serviceCardText">{t(text)}</span>
              <span className="serviceCardArrow" aria-hidden="true">
                {"↓"}
              </span>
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
          <p className="directionAlso">
            <Link href={localizedPath(servicePath("web"), locale)}>
              {t("More about web platforms")}
              {" →"}
            </Link>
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
            <p className="directionAlso">
              <Link href={localizedPath(servicePath("mobile"), locale)}>
                {t("More about mobile apps")}
                {" →"}
              </Link>
            </p>
          </div>
          {driverAppScreen ? (
            <figure className="directionPhone" data-reveal>
              <Image
                src={driverAppScreen}
                alt={t("The Darasoft Driver app")}
                width={390}
                height={844}
                sizes="300px"
              />
            </figure>
          ) : (
            <Link
              className="directionExample"
              href={localizedPath(`/work/${transport.slug}`, locale)}
              data-reveal
            >
              <span className="directionExampleMarker">
                {t("A real example")}
              </span>
              <strong>{t("Darasoft Driver")}</strong>
              <span>
                {t(
                  "The mobile app drivers use with Darasoft Transport, our platform for transport companies.",
                )}
              </span>
              <span className="directionExampleLink">
                {t("See Darasoft Transport")}
                <span aria-hidden="true">{" →"}</span>
              </span>
            </Link>
          )}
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
          <p className="directionAlso">
            <Link href={localizedPath(servicePath("commerce"), locale)}>
              {t("More about online stores")}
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

      <section className="companyTint">
        <div
          className="shell companySection serviceDirection"
          id="design"
          aria-labelledby="design-title"
        >
          <div className="directionCopy" data-reveal>
            <h2 id="design-title">{t("UI/UX design")}</h2>
            <p className="solutionProblem">
              {t(
                "Sometimes you already have developers, or you want to see the product before anyone writes code.",
              )}
            </p>
            <p>
              {t(
                "We design the interface on its own: the user journeys, a clickable prototype and the final screens, ready to hand over to your development team or to ours.",
              )}
            </p>
            <p className="deliverable">
              {t("User journeys · Prototypes · Final screens · Handover")}
            </p>
            <p className="directionAlso directionLinks">
              <Link href={localizedPath(servicePath("design"), locale)}>
                {t("More about UI/UX design")}
                {" →"}
              </Link>
              <Link href={localizedPath("/contact?service=design", locale)}>
                {t("Ask about a design project")}
                {" →"}
              </Link>
              <Link href={localizedPath("/work?filter=design", locale)}>
                {t("See all our design projects")}
                {" →"}
              </Link>
            </p>
          </div>
          <ul className="designExamples" aria-label={t("Design projects")}>
            {designExamples.map((slug) => {
              const project = projectItem(slug).project;
              return (
                <li key={slug} data-reveal>
                  <Link href={localizedPath(`/work/${slug}`, locale)}>
                    {project.cover ? (
                      <Image
                        src={project.cover}
                        alt=""
                        width={1600}
                        height={1200}
                        sizes="(max-width: 860px) 45vw, 22vw"
                      />
                    ) : null}
                    <span>{t(project.name)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        className="shell companySection workflowSection"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="workflowHead" data-reveal>
          <p className="sectionMarker">{t("How we work")}</p>
          <h2 id="process-title">{t("From the first message to launch.")}</h2>
        </div>
        <ol className="workflowSteps">
          {steps.map(({ title, text, result }, index) => (
            <li key={title} data-reveal>
              <span className="workflowNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
              <p className="workflowResult">
                <span>{t("You get:")}</span> {t(result)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="companyNavy">
        <div
          className="shell companySection includedLayout"
          id="included"
          aria-labelledby="included-title"
        >
          <h2 id="included-title" data-reveal>
            {t("What we take care of.")}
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

      <Questions questions={generalQuestions[locale]} locale={locale} />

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
