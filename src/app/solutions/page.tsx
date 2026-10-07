import type { Metadata } from "next";
import Link from "next/link";
import {
  CompanyPage,
  InterfaceFlow,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";

const description =
  "Software shaped around business problems: custom platforms, logistics and fleet, field operations, eCommerce, AI workflows and customer portals.";
export const metadata: Metadata = {
  title: "Business Software Solutions — DaraSoft",
  description,
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/solutions" } }
    : {}),
  openGraph: {
    title: "Business Software Solutions — DaraSoft",
    description,
    type: "website",
    locale: "en_GB",
    siteName: "DaraSoft",
  },
};

function Capabilities({ items }: { items: [string, string][] }) {
  return (
    <div className="solutionCapabilities">
      <span>Relevant capabilities</span>
      <ul>
        {items.map(([label, id]) => (
          <li key={id}>
            <Link href={`/services#${id}`}>{label} ↗</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <CompanyPage route="solutions">
      <section className="shell companyHero solutionsHero">
        <p className="eyebrow" data-reveal>
          Solutions / Built around your business
        </p>
        <h1 data-reveal>
          Start with the friction.
          <br />
          <em>Build what removes it.</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            Disconnected tools. Repeated data entry. Work that stalls between
            teams. The right software starts with understanding where your
            business gets stuck.
          </p>
          <a className="companyAction" href="#platforms">
            Explore the possibilities <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="shell companySection platformSolution" id="platforms">
        <div data-reveal>
          <p className="sectionMarker">01 / Bring the work together</p>
          <h2>Custom Business Platforms</h2>
          <p className="solutionProblem">
            When spreadsheets and separate tools become the operating system of
            your business, keeping everyone aligned becomes a job of its own.
          </p>
          <p>
            We can build a shared workspace for your records, approvals and
            reporting, with role-based access and connections to existing
            systems. Start with one workflow and extend it as needs become
            clearer.
          </p>
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Product Design", "design"],
              ["Integrations", "integrations"],
            ]}
          />
          <ProjectLink />
        </div>
        <div className="solutionVisual" data-reveal>
          <InterfaceFlow
            label="A connected business workflow"
            steps={["Request", "Review & approve", "Deliver & record"]}
          />
          <p>One place to see the next step.</p>
        </div>
      </section>

      <section className="companyNavy">
        <div className="shell companySection fieldSolutions">
          <header data-reveal>
            <p className="sectionMarker">02 / Beyond the office</p>
            <h2>
              Keep the field
              <br />
              and the office in sync.
            </h2>
          </header>
          <article id="logistics" data-reveal>
            <span className="solutionIndex">A / Movement</span>
            <h3>Logistics &amp; Fleet Software</h3>
            <p className="solutionProblem">
              Dispatch, drivers and office teams need the same information, but
              updates often arrive through calls, messages and separate files.
            </p>
            <p>
              We can build dispatch workspaces, driver applications, vehicle
              records and delivery-document workflows, with integrations to your
              existing tracking or transport systems.
            </p>
            <Capabilities
              items={[
                ["Web Development", "web"],
                ["Mobile Apps", "mobile"],
                ["Integrations", "integrations"],
              ]}
            />
            <ProjectLink />
          </article>
          <article id="operations" data-reveal>
            <span className="solutionIndex">B / Execution</span>
            <h3>Operations &amp; Field Management</h3>
            <p className="solutionProblem">
              Work happens on site. Instructions and evidence need to travel
              with it, even when connectivity is unreliable.
            </p>
            <p>
              We can build job scheduling, mobile checklists, photo capture and
              review flows that connect field work to office follow-up. Offline
              behavior is designed around the tasks that cannot wait.
            </p>
            <Capabilities
              items={[
                ["Mobile Apps", "mobile"],
                ["Product Design", "design"],
                ["Quality Assurance", "qa"],
              ]}
            />
            <ProjectLink />
          </article>
        </div>
      </section>

      <section className="shell companySection commerceSolution" id="commerce">
        <div data-reveal>
          <p className="sectionMarker">03 / From order to fulfilment</p>
          <h2>eCommerce Platforms</h2>
        </div>
        <div data-reveal>
          <p className="solutionProblem">
            A storefront is only one part of selling online. Product data,
            stock, payments and fulfilment need to work together.
          </p>
          <p>
            We can build customer-facing stores, tailored purchasing flows and
            back-office integrations, including B2B ordering where pricing and
            permissions depend on the account.
          </p>
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Integrations", "integrations"],
              ["Cloud Infrastructure", "cloud"],
            ]}
          />
          <ProjectLink />
        </div>
        <ol
          className="commerceFlow"
          aria-label="Connected commerce workflow"
          data-reveal
        >
          {["Discover", "Order", "Pay", "Fulfil"].map((label, i) => (
            <li key={label}>
              <span>0{i + 1}</span>
              <strong>{label}</strong>
              <span aria-hidden="true">↗</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="companyWhite">
        <div className="shell companySection aiSolution" id="automation">
          <div data-reveal>
            <p className="sectionMarker">04 / Make room for judgment</p>
            <h2>
              AI &amp; Workflow
              <br />
              Automation
            </h2>
            <p className="solutionProblem">
              Your team spends time sorting documents, finding information and
              moving data instead of acting on it.
            </p>
          </div>
          <div data-reveal>
            <p>
              We can build document-processing pipelines, internal knowledge
              assistants and approval workflows. Define what can run
              automatically, what needs review and how exceptions reach the
              right person.
            </p>
            <p>
              AI belongs where its output can be evaluated. Human review and
              traceability are part of the workflow, not an afterthought.
            </p>
            <Capabilities
              items={[
                ["AI & Machine Learning", "ai"],
                ["Automation", "integrations"],
                ["Technology Consulting", "consulting"],
              ]}
            />
            <ProjectLink />
          </div>
          <div className="reviewFlow" data-reveal>
            <span>Information in</span>
            <span aria-hidden="true">→</span>
            <strong>AI-assisted processing</strong>
            <span aria-hidden="true">→</span>
            <span>Human review</span>
            <span aria-hidden="true">→</span>
            <span>Action</span>
          </div>
        </div>
      </section>

      <section className="shell companySection portalSolution" id="portals">
        <div className="portalStatement" data-reveal>
          <span className="sectionMarker">05 / A direct connection</span>
          <p>
              Can I check
            <br />
              that myself?
          </p>
        </div>
        <div data-reveal>
          <h2>
            Customer Portals
            <br />
            &amp; Mobile Apps
          </h2>
          <p className="solutionProblem">
            Customers contact your team for information or routine actions that
            should be available whenever they need them.
          </p>
          <p>
            We can build secure account spaces for documents, requests, bookings
            and service updates, with a mobile experience where it adds value.
            Your team keeps control of permissions and the systems behind each
            interaction.
          </p>
          <Capabilities
            items={[
              ["Web Development", "web"],
              ["Mobile Apps", "mobile"],
              ["Product Design", "design"],
            ]}
          />
          <ProjectLink />
        </div>
      </section>
      <PageClosing title="Your workflow won’t fit a category exactly.">
        Bring the process, the constraints and the tools you use today. We’ll
        help identify a sensible first step.
      </PageClosing>
    </CompanyPage>
  );
}
