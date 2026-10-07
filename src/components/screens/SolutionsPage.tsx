import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import {
  CompanyPage,
  InterfaceFlow,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";
function Capabilities({
  items,
  locale = "en",
}: {
  items: [string, string][];
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <div className="solutionCapabilities">
      <span>{t("Relevant capabilities")}</span>
      <ul>
        {items.map(([label, id]) => (
          <li key={id}>
            <Link href={localizedPath(`/services#${id}`, locale)}>
              {t(label)}
              {" \u2197"}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default function SolutionsPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <CompanyPage route="solutions" locale={locale}>
      <section className="shell companyHero solutionsHero">
        <p className="eyebrow" data-reveal>
          {t("Solutions / Built around your business")}
        </p>
        <h1 data-reveal>
          {t("Start with the friction.")}
          <br />
          <em>{t("Build what removes it.")}</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            {t(
              "Disconnected tools. Repeated data entry. Work that stalls between teams. The right software starts with understanding where your business gets stuck.",
            )}
          </p>
          <a
            className="companyAction"
            href={localizedPath("#platforms", locale)}
          >
            {t("Explore the possibilities ")}
            <span aria-hidden="true">{"\u2193"}</span>
          </a>
        </div>
      </section>

      <section className="shell companySection platformSolution" id="platforms">
        <div data-reveal>
          <p className="sectionMarker">{t("01 / Bring the work together")}</p>
          <h2>{t("Custom Business Platforms")}</h2>
          <p className="solutionProblem">
            {t(
              "When spreadsheets and separate tools become the operating system of your business, keeping everyone aligned becomes a job of its own.",
            )}
          </p>
          <p>
            {t(
              "We can build a shared workspace for your records, approvals and reporting, with role-based access and connections to existing systems. Start with one workflow and extend it as needs become clearer.",
            )}
          </p>
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Product Design", "design"],
              ["Integrations", "integrations"],
            ]}
            locale={locale}
          />
          <ProjectLink locale={locale} />
        </div>
        <div className="solutionVisual" data-reveal>
          <InterfaceFlow
            label={t("A connected business workflow")}
            steps={["Request", "Review & approve", "Deliver & record"]}
            locale={locale}
          />
          <p>{t("One place to see the next step.")}</p>
        </div>
      </section>

      <section className="companyNavy">
        <div className="shell companySection fieldSolutions">
          <header data-reveal>
            <p className="sectionMarker">{t("02 / Beyond the office")}</p>
            <h2>
              {t("Keep the field")}
              <br />
              {t("and the office in sync.")}
            </h2>
          </header>
          <article id="logistics" data-reveal>
            <span className="solutionIndex">{t("A / Movement")}</span>
            <h3>{t("Logistics & Fleet Software")}</h3>
            <p className="solutionProblem">
              {t(
                "Dispatch, drivers and office teams need the same information, but updates often arrive through calls, messages and separate files.",
              )}
            </p>
            <p>
              {t(
                "We can build dispatch workspaces, driver applications, vehicle records and delivery-document workflows, with integrations to your existing tracking or transport systems.",
              )}
            </p>
            <Capabilities
              items={[
                ["Web Development", "web"],
                ["Mobile Apps", "mobile"],
                ["Integrations", "integrations"],
              ]}
              locale={locale}
            />
            <ProjectLink locale={locale} />
          </article>
          <article id="operations" data-reveal>
            <span className="solutionIndex">{t("B / Execution")}</span>
            <h3>{t("Operations & Field Management")}</h3>
            <p className="solutionProblem">
              {t(
                "Work happens on site. Instructions and evidence need to travel with it, even when connectivity is unreliable.",
              )}
            </p>
            <p>
              {t(
                "We can build job scheduling, mobile checklists, photo capture and review flows that connect field work to office follow-up. Offline behavior is designed around the tasks that cannot wait.",
              )}
            </p>
            <Capabilities
              items={[
                ["Mobile Apps", "mobile"],
                ["Product Design", "design"],
                ["Quality Assurance", "qa"],
              ]}
              locale={locale}
            />
            <ProjectLink locale={locale} />
          </article>
        </div>
      </section>

      <section className="shell companySection commerceSolution" id="commerce">
        <div data-reveal>
          <p className="sectionMarker">{t("03 / From order to fulfilment")}</p>
          <h2>{t("eCommerce Platforms")}</h2>
        </div>
        <div data-reveal>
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
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Integrations", "integrations"],
              ["Cloud Infrastructure", "cloud"],
            ]}
            locale={locale}
          />
          <ProjectLink locale={locale} />
        </div>
        <ol
          className="commerceFlow"
          aria-label={t("Connected commerce workflow")}
          data-reveal
        >
          {["Discover", "Order", "Pay", "Fulfil"].map((label, i) => (
            <li key={label}>
              <span>
                {"0"}
                {i + 1}
              </span>
              <strong>{t(label)}</strong>
              <span aria-hidden="true">{"\u2197"}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="companyWhite">
        <div className="shell companySection aiSolution" id="automation">
          <div data-reveal>
            <p className="sectionMarker">{t("04 / Make room for judgment")}</p>
            <h2>
              {t("AI & Workflow")}
              <br />
              {t("Automation")}
            </h2>
            <p className="solutionProblem">
              {t(
                "Your team spends time sorting documents, finding information and moving data instead of acting on it.",
              )}
            </p>
          </div>
          <div data-reveal>
            <p>
              {t(
                "We can build document-processing pipelines, internal knowledge assistants and approval workflows. Define what can run automatically, what needs review and how exceptions reach the right person.",
              )}
            </p>
            <p>
              {t(
                "AI belongs where its output can be evaluated. Human review and traceability are part of the workflow, not an afterthought.",
              )}
            </p>
            <Capabilities
              items={[
                ["AI & Machine Learning", "ai"],
                ["Automation", "integrations"],
                ["Technology Consulting", "consulting"],
              ]}
              locale={locale}
            />
            <ProjectLink locale={locale} />
          </div>
          <div className="reviewFlow" data-reveal>
            <span>{t("Information in")}</span>
            <span aria-hidden="true">{"\u2192"}</span>
            <strong>{t("AI-assisted processing")}</strong>
            <span aria-hidden="true">{"\u2192"}</span>
            <span>{t("Human review")}</span>
            <span aria-hidden="true">{"\u2192"}</span>
            <span>{t("Action")}</span>
          </div>
        </div>
      </section>

      <section className="shell companySection portalSolution" id="portals">
        <div className="portalStatement" data-reveal>
          <span className="sectionMarker">{t("05 / A direct connection")}</span>
          <p>
            {t("Can I check")}
            <br />
            {t("that myself?")}
          </p>
        </div>
        <div data-reveal>
          <h2>
            {t("Customer Portals")}
            <br />
            {t("& Mobile Apps")}
          </h2>
          <p className="solutionProblem">
            {t(
              "Customers contact your team for information or routine actions that should be available whenever they need them.",
            )}
          </p>
          <p>
            {t(
              "We can build secure account spaces for documents, requests, bookings and service updates, with a mobile experience where it adds value. Your team keeps control of permissions and the systems behind each interaction.",
            )}
          </p>
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Mobile Apps", "mobile"],
              ["Product Design", "design"],
            ]}
            locale={locale}
          />
          <ProjectLink locale={locale} />
        </div>
      </section>
      <PageClosing
        title={t("Your workflow won\u2019t fit a category exactly.")}
        locale={locale}
      >
        {t(
          "Bring the process, the constraints and the tools you use today. We\u2019ll help identify a sensible first step.",
        )}
      </PageClosing>
    </CompanyPage>
  );
}
