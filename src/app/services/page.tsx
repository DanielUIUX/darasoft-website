import type { Metadata } from "next";
import Link from "next/link";
import {
  CompanyPage,
  InterfaceFlow,
  PageClosing,
  ProjectLink,
} from "@/components/pages/CompanyPage";

const description =
  "From product strategy and UX to web, mobile, AI, quality assurance and cloud delivery. Explore DaraSoft’s nine software engineering capabilities.";
export const metadata: Metadata = {
  title: "Software Development Services — DaraSoft",
  description,
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/services" } }
    : {}),
  openGraph: {
    title: "Software Development Services — DaraSoft",
    description,
    type: "website",
    locale: "en_GB",
    siteName: "DaraSoft",
  },
};

export default function ServicesPage() {
  return (
    <CompanyPage route="services">
      <section className="shell companyHero servicesHero">
        <p className="eyebrow" data-reveal>
          Services / From idea to production
        </p>
        <h1 data-reveal>
          Good software.
          <br />
          <em>Every step of the way.</em>
        </h1>
        <div className="companyHeroBottom" data-reveal>
          <p>
            Start with a business problem. Shape the right product. Build, test
            and keep improving it with one engineering partner.
          </p>
          <ProjectLink>Tell us what you’re building</ProjectLink>
        </div>
        <nav className="serviceJourney" aria-label="Service stages" data-reveal>
          {[
            ["Strategy", "consulting"],
            ["Design", "design"],
            ["Engineering", "web"],
            ["Testing", "qa"],
            ["Launch", "cloud"],
            ["Improve", "support"],
          ].map(([label, id], index) => (
            <a key={id} href={`#${id}`}>
              <span>0{index + 1}</span>
              {label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </section>

      <section
        className="shell companySection serviceDiscovery"
        aria-labelledby="discovery-title"
      >
        <div className="sectionMarker" data-reveal>
          01 / Find the right starting point
        </div>
        <h2 id="discovery-title" data-reveal>
          Clarity before
          <br />
          complexity.
        </h2>
        <div className="discoveryColumns">
          <article id="consulting" data-reveal>
            <h3>Technology Consulting</h3>
            <p>
              Turn an open brief into a practical delivery plan. We examine the
              workflows, constraints and existing systems before recommending
              what to build, connect or leave alone.
            </p>
            <ul>
              <li>Discovery and scope definition</li>
              <li>Architecture and technical reviews</li>
              <li>Roadmaps and implementation priorities</li>
            </ul>
          </article>
          <article id="design" data-reveal>
            <h3>UI/UX &amp; Product Design</h3>
            <p>
              Make the product understandable before writing the application.
              Map the user journey, test the key interactions and give the
              delivery team a consistent interface language.
            </p>
            <ul>
              <li>User flows and wireframes</li>
              <li>Interactive prototypes</li>
              <li>Interface design and design systems</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="companyWhite">
        <div className="shell companySection engineeringLayout">
          <div data-reveal>
            <p className="sectionMarker">02 / Build the product</p>
            <h2>
              One product.
              <br />
              The right interfaces.
            </h2>
            <p className="companyIntro">
              A shared foundation for the people using your software at a desk,
              on a phone or out in the field.
            </p>
          </div>
          <div className="engineeringVisual" data-reveal>
            <InterfaceFlow
              label="Product workspace"
              steps={[
                "Plan the workflow",
                "Build the interface",
                "Connect the systems",
              ]}
            />
            <div className="mobileOutline">
              <span>Mobile</span>
              <strong>Work on the move.</strong>
              <span>Capture → Sync</span>
            </div>
          </div>
          <article id="web" data-reveal>
            <h3>Web Development</h3>
            <p>
              Custom business platforms, customer portals and web applications
              built around your processes. We connect the interface to
              dependable APIs, permissions and data models.
            </p>
            <p className="deliverable">
              Web applications · APIs · Business platforms
            </p>
          </article>
          <article id="mobile" data-reveal>
            <h3>Mobile App Development</h3>
            <p>
              iOS and Android applications that fit how people actually work.
              From camera capture to offline workflows, the experience should
              make sense beyond a desktop browser.
            </p>
            <p className="deliverable">
              Native &amp; cross-platform · Offline workflows · Device
              integrations
            </p>
          </article>
        </div>
      </section>

      <section className="companyNavy">
        <div className="shell companySection automationLayout">
          <div data-reveal>
            <p className="sectionMarker">03 / Connect the work</p>
            <h2>
              Less copying.
              <br />
              More continuity.
            </h2>
            <p className="companyIntro">
              Give information a clear path between people, tools and decisions.
            </p>
          </div>
          <div className="stackedServices">
            <article id="ai" data-reveal>
              <h3>AI &amp; Machine Learning</h3>
              <p>
                Apply AI where it has a defined job: extracting information,
                finding relevant documents or helping a person review a
                decision. We plan evaluation, data handling and human oversight
                alongside the feature.
              </p>
              <p className="deliverable">
                Document processing · Knowledge assistants · Model integration
              </p>
            </article>
            <article id="integrations" data-reveal>
              <h3>Integrations &amp; Automation</h3>
              <p>
                Connect the software your team already relies on. Replace
                repeated manual handoffs with traceable workflows, clear error
                handling and data that stays consistent between systems.
              </p>
              <p className="deliverable">
                Third-party APIs · System integrations · Workflow automation
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="shell companySection releaseLayout">
        <div data-reveal>
          <p className="sectionMarker">04 / Test, then release</p>
          <h2>
            Ready means more
            <br />
            than finished.
          </h2>
        </div>
        <article id="qa" data-reveal>
          <h3>Quality Assurance &amp; Testing</h3>
          <p>
            Test the journeys people depend on, including the awkward edge
            cases. Combine hands-on testing with automation to protect existing
            behavior as the product changes.
          </p>
          <ul>
            <li>Functional and regression testing</li>
            <li>Automated checks for critical journeys</li>
            <li>Accessibility and performance checks</li>
          </ul>
        </article>
        <article id="cloud" data-reveal>
          <h3>DevOps &amp; Cloud Infrastructure</h3>
          <p>
            Make delivery repeatable and production easier to operate. Establish
            environments, deployment pipelines and monitoring with a clear plan
            for recovery.
          </p>
          <ul>
            <li>Cloud architecture and environments</li>
            <li>CI/CD and release workflows</li>
            <li>Monitoring, backups and recovery planning</li>
          </ul>
        </article>
      </section>

      <section className="companySupport">
        <div className="shell companySection" id="support" data-reveal>
          <p className="sectionMarker">05 / Keep improving</p>
          <h2>Maintenance &amp; Support</h2>
          <div className="supportBody">
            <p>
              Launch starts a new phase. Keep dependencies current, investigate
              issues and use real feedback to decide what comes next. We help
              turn an evolving product into a manageable, ongoing engineering
              effort.
            </p>
            <Link className="companyAction" href="/solutions">
              Explore business solutions <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <PageClosing title="A full product team. Or the expertise you’re missing.">
        Tell us where you are today, what needs to change and what your team
        already has in place.
      </PageClosing>
    </CompanyPage>
  );
}
