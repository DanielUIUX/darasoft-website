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
            {t("About Darasoft")}
          </p>
          <h1 data-reveal>
            {t("Who builds")}
            <br />
            <em>{t("your software.")}</em>
          </h1>
          <div className="companyHeroBottom" data-reveal>
            <p>
              {t(
                "Darasoft is a small software company in Romania. Designers and developers work on each project together, from the first conversation to the updates after launch.",
              )}
            </p>
            <Link
              className="companyAction"
              href={localizedPath("/contact", locale)}
            >
              {t("Write to us ")}
              <span aria-hidden="true">{"\u2197"}</span>
            </Link>
          </div>
        </section>
        <section className="shell companySection aboutPosition">
          <p className="sectionMarker" data-reveal>
            {t("Who we are")}
          </p>
          <h2 data-reveal>
            {t("A software company")}
            <br />
            {t("from Romania.")}
          </h2>
          <div data-reveal>
            <p>
              {t(
                "We work with clients in Romania and elsewhere in Europe, in person or remotely. We build web platforms, mobile apps, online stores and the tools that connect them to the rest of a company’s systems.",
              )}
            </p>
            <p>
              {t(
                "We also help decide what to build before we build it: which features come first, how people will use them, how they will be tested and who looks after them afterwards.",
              )}
            </p>
            <p>
              {t(
                "Our designers and developers work on the same problems. A screen layout affects the database and the speed of the app; a technical choice affects what users can do. Both are easier to get right when they are planned together.",
              )}
            </p>
          </div>
        </section>
        <section className="aboutWhite">
          <div className="shell companySection">
            <div className="aboutWorkHeading" data-reveal>
              <p className="sectionMarker">{t("How we work with clients")}</p>
              <h2>
                {t("Four steps,")}
                <br />
                {t("from first call to launch.")}
              </h2>
              <p>
                {t(
                  "You don’t need a full specification to start. A description of the problem is enough; we work out the details together.",
                )}
              </p>
            </div>
            <ol className="aboutSteps">
              {[
                [
                  "First conversations",
                  "We talk about the people, processes and systems involved, what we already know, what still needs checking and what the first version must do.",
                ],
                [
                  "Prototype and decide",
                  "We go through flows, prototypes and technical options with you. Each option comes with its cost and trade-offs, so you decide with the full picture.",
                ],
                [
                  "Build in stages",
                  "At the end of each stage you test a working version, and we agree on what comes next.",
                ],
                [
                  "Launch and after",
                  "We plan the launch, hosting and maintenance. After launch the product is documented, so we or another team can continue the work.",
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
              <p className="sectionMarker">{t("What we do")}</p>
              <h2>
                {t("Six specialities,")}
                <br />
                {t("one project team.")}
              </h2>
              <p>
                {t(
                  "Depending on the project, some of these are involved from day one and others only at certain stages.",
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
            <p className="sectionMarker">{t("How we decide")}</p>
            <h2>
              {t("Three rules")}
              <br />
              {t("we try to keep.")}
            </h2>
          </div>
          <div>
            {[
              [
                "Look at the process first",
                "A new feature isn’t always the fix. Often the problem is how information moves between people, so that’s where we look first.",
              ],
              [
                "Explain the choices",
                "We tell you why we chose a technology or a design, and what we gave up for it.",
              ],
              [
                "Test as we go",
                "Accessibility, testing and readable code are part of every stage, from the first version onwards.",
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
              {t("Our services")}
            </p>
            <h2 data-reveal>
              {t("From planning")}
              <br />
              {t("to maintenance.")}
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
          <p className="eyebrow">{t("Next step")}</p>
          <h2>
            {t("Where does your")}
            <br />
            {t("project stand today?")}
          </h2>
          <div>
            <p>
              {t(
                "A new idea, a process that has become hard to manage or a product that needs work. Tell us about it.",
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
