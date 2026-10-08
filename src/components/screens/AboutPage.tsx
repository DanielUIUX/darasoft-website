import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { disciplines, teamMembers } from "@/lib/company";
import "@/components/pages/about-contact.css";
export default function AboutPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <CompanyPage route="about" locale={locale}>
      <div className="aboutPage">
        <section className="shell companyHero">
          <p className="eyebrow" data-reveal>
            {t("About / One connected product team")}
          </p>
          <h1 data-reveal>
            {t("Software is a")}
            <br />
            <em>{t("team effort.")}</em>
          </h1>
          <div className="companyHeroBottom" data-reveal>
            <p>
              {t(
                "Darasoft brings product thinking, design and engineering together to build software around the way a business works.",
              )}
            </p>
            <Link
              className="companyAction"
              href={localizedPath("/contact", locale)}
            >
              {t("Start a conversation ")}
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
          </div>
        </section>
        <section className="shell companySection aboutPosition">
          <p className="sectionMarker" data-reveal>
            {t("Who we are")}
          </p>
          <h2 data-reveal>
            {t("From the first question")}
            <br />
            {t("to the next release.")}
          </h2>
          <div data-reveal>
            <p>
              {t(
                "Darasoft is a software and product engineering company based in Romania, working across Europe and remotely. We build custom web platforms, mobile applications, commerce experiences and tools that connect everyday operations.",
              )}
            </p>
            <p>
              {t(
                "Our work covers the decisions around the software as well as its implementation: what to build, how people will use it, how to test it and how to keep it running.",
              )}
            </p>
            <p>
              {t(
                "Design and engineering work on the same problem. An interface decision has implications for data, performance and maintenance; a technical decision changes what people can do with the product.",
              )}
            </p>
          </div>
        </section>
        <section className="aboutWhite">
          <div className="shell companySection">
            <div className="aboutWorkHeading" data-reveal>
              <p className="sectionMarker">{t("How clients work with us")}</p>
              <h2>
                {t("Shared context.")}
                <br />
                {t("Clear next steps.")}
              </h2>
              <p>
                {t(
                  "Start with the business problem, even if you do not have a complete specification. We can shape a new product or contribute to an existing one.",
                )}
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
                  <span>
                    {"0"}
                    {i + 1}
                  </span>
                  <h3>{t(title)}</h3>
                  <p>{t(text)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="aboutDisciplines">
          <div className="shell companySection">
            <div data-reveal>
              <p className="sectionMarker">
                {t("The disciplines behind the work")}
              </p>
              <h2>
                {t("Different expertise.")}
                <br />
                {t("A shared product.")}
              </h2>
              <p>
                {t(
                  "These are the areas of practice that connect across a project, from discovery through operation.",
                )}
              </p>
            </div>
            <div className="disciplineList">
              {disciplines.map((item) => (
                <div key={item.name} data-reveal>
                  <h3>{t(item.name)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {teamMembers.length > 0 && (
          <section className="shell companySection">
            <p className="sectionMarker" data-reveal>
              {t("The people")}
            </p>
            <h2 data-reveal>{t("Meet the team.")}</h2>
            <div className="teamProfiles">
              {teamMembers.map((member) => (
                <article key={member.name} data-reveal>
                  <h3>{t(member.name)}</h3>
                  <p className="eyebrow">{t(member.role)}</p>
                  <p>{t(member.bio)}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="shell companySection aboutPrinciples">
          <div data-reveal>
            <p className="sectionMarker">{t("What guides the work")}</p>
            <h2>
              {t("Useful decisions")}
              <br />
              {t("over easy promises.")}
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
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="aboutCapabilities">
          <div className="shell companySection">
            <p className="sectionMarker" data-reveal>
              {t("What we bring")}
            </p>
            <h2 data-reveal>
              {t("Expertise across")}
              <br />
              {t("the product lifecycle.")}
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
                  <Link href={localizedPath(`/services#${id}`, locale)}>
                    {t(label)}
                    <span aria-hidden="true">{"\u2197"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell companyClosing" data-reveal>
          <p className="eyebrow">{t("Let\u2019s start with your context")}</p>
          <h2>
            {t("Where does your")}
            <br />
            {t("project stand today?")}
          </h2>
          <div>
            <p>
              {t(
                "A new idea, a difficult workflow or an existing product that needs attention. Tell us what you want to change.",
              )}
            </p>
            <Link
              className="companyAction"
              href={localizedPath("/contact", locale)}
            >
              {t("Start a project ")}
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
          </div>
        </section>
      </div>
    </CompanyPage>
  );
}
