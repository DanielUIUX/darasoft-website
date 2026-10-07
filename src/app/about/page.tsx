import type { Metadata } from "next";
import Link from "next/link";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { disciplines, teamMembers } from "@/lib/company";
import "@/components/pages/about-contact.css";

const description =
  "Meet DaraSoft’s approach to software: product strategy, design, engineering, QA, automation and infrastructure working together.";
export const metadata: Metadata = {
  title: "About DaraSoft — Software, Design & Engineering",
  description,
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/about" } }
    : {}),
  openGraph: {
    title: "About DaraSoft — Software, Design & Engineering",
    description,
    type: "website",
    siteName: "DaraSoft",
    locale: "en_GB",
  },
};

export default function AboutPage() {
  return (
    <CompanyPage route="about">
      <div className="aboutPage">
        <section className="shell companyHero">
          <p className="eyebrow" data-reveal>
            About / One connected product team
          </p>
          <h1 data-reveal>
            Software is a<br />
            <em>team effort.</em>
          </h1>
          <div className="companyHeroBottom" data-reveal>
            <p>
              DaraSoft brings product thinking, design and engineering together
              to build software around the way a business works.
            </p>
            <Link className="companyAction" href="/contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
        <section className="shell companySection aboutPosition">
          <p className="sectionMarker" data-reveal>
            Who we are
          </p>
          <h2 data-reveal>
            From the first question
            <br />
            to the next release.
          </h2>
          <div data-reveal>
            <p>
              DaraSoft is a software and product engineering company based in
              Romania, working across Europe and remotely. We build custom web
              platforms, mobile applications, commerce experiences and tools
              that connect everyday operations.
            </p>
            <p>
              Our work covers the decisions around the software as well as its
              implementation: what to build, how people will use it, how to test
              it and how to keep it running.
            </p>
            <p>
              Design and engineering work on the same problem. An interface
              decision has implications for data, performance and maintenance; a
              technical decision changes what people can do with the product.
            </p>
          </div>
        </section>
        <section className="aboutWhite">
          <div className="shell companySection">
            <div className="aboutWorkHeading" data-reveal>
              <p className="sectionMarker">How clients work with us</p>
              <h2>
                Shared context.
                <br />
                Clear next steps.
              </h2>
              <p>
                Start with the business problem, even if you do not have a
                complete specification. We can shape a new product or contribute
                to an existing one.
              </p>
            </div>
            <ol className="aboutSteps">
              {[
                [
                  "Understand the work",
                  "Discuss the people, processes and systems involved. Identify what is known, what needs investigation and what a useful first release should achieve.",
                ],
                [
                  "Make decisions together",
                  "Review flows, prototypes and technical options. Keep trade-offs visible so scope and priorities can be agreed with context.",
                ],
                [
                  "Build and review",
                  "Develop in manageable increments. Use working software and testing to review progress and decide the next priorities.",
                ],
                [
                  "Prepare for what follows",
                  "Plan deployment, ongoing care and further improvements. A release should leave the product understandable and ready to evolve.",
                ],
              ].map(([title, text], i) => (
                <li key={title} data-reveal>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="aboutDisciplines">
          <div className="shell companySection">
            <div data-reveal>
              <p className="sectionMarker">The disciplines behind the work</p>
              <h2>
                Different expertise.
                <br />A shared product.
              </h2>
              <p>
                These are the areas of practice that connect across a project,
                from discovery through operation.
              </p>
            </div>
            <div className="disciplineList">
              {disciplines.map((item) => (
                <div key={item.name} data-reveal>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {teamMembers.length > 0 && (
          <section className="shell companySection">
            <p className="sectionMarker" data-reveal>
              The people
            </p>
            <h2 data-reveal>Meet the team.</h2>
            <div className="teamProfiles">
              {teamMembers.map((member) => (
                <article key={member.name} data-reveal>
                  <h3>{member.name}</h3>
                  <p className="eyebrow">{member.role}</p>
                  <p>{member.bio}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="shell companySection aboutPrinciples">
          <div data-reveal>
            <p className="sectionMarker">What guides the work</p>
            <h2>
              Useful decisions
              <br />
              over easy promises.
            </h2>
          </div>
          <div>
            {[
              [
                "Understand before adding",
                "A new feature is not always the answer. First look at the workflow and the information people need to do their job.",
              ],
              [
                "Keep the reasoning visible",
                "Explain the choices behind the design and technology. Clear trade-offs help everyone make better decisions as a project develops.",
              ],
              [
                "Treat quality as daily work",
                "Readability, accessibility, testing and maintainability belong in the delivery process, not in a separate conversation at the end.",
              ],
            ].map(([title, text]) => (
              <div className="aboutPrinciple" key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="aboutCapabilities">
          <div className="shell companySection">
            <p className="sectionMarker" data-reveal>
              What we bring
            </p>
            <h2 data-reveal>
              Expertise across
              <br />
              the product lifecycle.
            </h2>
            <ul>
              {[
                ["Web Development", "web"],
                ["Mobile App Development", "mobile"],
                ["UI/UX & Product Design", "design"],
                ["Quality Assurance & Testing", "qa"],
                ["AI & Machine Learning", "ai"],
                ["DevOps & Cloud Infrastructure", "cloud"],
                ["Integrations & Automation", "integrations"],
                ["Technology Consulting", "consulting"],
                ["Maintenance & Support", "support"],
              ].map(([label, id]) => (
                <li key={id} data-reveal>
                  <Link href={`/services#${id}`}>
                    {label}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell companyClosing" data-reveal>
          <p className="eyebrow">Let’s start with your context</p>
          <h2>
            Where does your
            <br />
            project stand today?
          </h2>
          <div>
            <p>
              A new idea, a difficult workflow or an existing product that needs
              attention. Tell us what you want to change.
            </p>
            <Link className="companyAction" href="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>
    </CompanyPage>
  );
}
