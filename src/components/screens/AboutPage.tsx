import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { teamMembers } from "@/lib/company";
import "@/components/pages/about-contact.css";

const principles = [
  {
    title: "Look at the process first",
    text: "A new feature isn’t always the fix. Often the problem is how information moves between people, so that’s where we look first.",
  },
  {
    title: "Explain the choices",
    text: "We tell you why we chose a technology or a design, and what we gave up for it.",
  },
  {
    title: "Test as we go",
    text: "Accessibility, testing and readable code are part of every stage, from the first version onwards.",
  },
] as const;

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
              <span aria-hidden="true">{"→"}</span>
            </Link>
          </div>
        </section>

        <section
          className="shell companySection aboutPosition"
          aria-labelledby="who-title"
        >
          <div data-reveal>
            <p className="sectionMarker">{t("Who we are")}</p>
            <h2 id="who-title">
              {t("A software company")}
              <br />
              {t("from Romania.")}
            </h2>
          </div>
          <div data-reveal>
            <p>
              {t(
                "We work with clients in Romania and elsewhere in Europe, in person or remotely. We build web platforms, mobile apps, online stores and the tools that connect them to the rest of a company’s systems.",
              )}
            </p>
            <p>
              {t(
                "Our designers and developers work on the same problems. A screen layout affects the database and the speed of the app; a technical choice affects what users can do. Both are easier to get right when they are planned together.",
              )}
            </p>
            <div className="aboutLinks">
              <Link
                className="companyAction"
                href={localizedPath("/services", locale)}
              >
                {t("What we build")}
                <span aria-hidden="true">{"→"}</span>
              </Link>
              <Link
                className="companyAction"
                href={localizedPath("/work", locale)}
              >
                {t("Projects")}
                <span aria-hidden="true">{"→"}</span>
              </Link>
            </div>
          </div>
        </section>

        {teamMembers.length > 0 && (
          <section className="aboutTeam" aria-labelledby="team-title">
            <div className="shell companySection">
              <div className="aboutTeamHead" data-reveal>
                <p className="sectionMarker">{t("The people")}</p>
                <h2 id="team-title">{t("Meet the team.")}</h2>
              </div>
              <div className="teamProfiles">
                {teamMembers.map((member) => (
                  <article
                    className="teamProfile"
                    key={member.name}
                    data-reveal
                  >
                    <div className="teamPhoto">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 25vw"
                        />
                      ) : (
                        <span aria-hidden="true">{member.name.charAt(0)}</span>
                      )}
                    </div>
                    <h3>{member.name}</h3>
                    <p className="teamRole">{t(member.role)}</p>
                    <p>{t(member.bio)}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section
          className="aboutPrinciplesBand"
          aria-labelledby="principles-title"
        >
          <div className="shell companySection aboutPrinciples">
            <div data-reveal>
              <p className="sectionMarker">{t("How we decide")}</p>
              <h2 id="principles-title">
                {t("Three rules")}
                <br />
                {t("we try to keep.")}
              </h2>
            </div>
            <div>
              {principles.map(({ title, text }) => (
                <div className="aboutPrinciple" key={title} data-reveal>
                  <h3>{t(title)}</h3>
                  <p>{t(text)}</p>
                </div>
              ))}
            </div>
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
              <span aria-hidden="true">{"→"}</span>
            </Link>
          </div>
        </section>
      </div>
    </CompanyPage>
  );
}
