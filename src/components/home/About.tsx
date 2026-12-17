import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
export function About({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="about" id="about">
      <div className="shell aboutGrid">
        <div data-reveal="left">
          <p className="eyebrow">{t("Why Darasoft")}</p>
          <h2>
            {t("A small team. You talk to the people who build your product.")}
          </h2>
          <p className="aboutCopy">
            {t(
              "No account managers in between and no passing the project from one supplier to another: design, development, testing and hosting stay with us.",
            )}
          </p>
        </div>
        <div className="aboutList" data-reveal="right">
          <div className="aboutItem">
            <span>{"01"}</span>
            <p>
              {t(
                "You work directly with the designers and developers on your project.",
              )}
            </p>
          </div>
          <div className="aboutItem">
            <span>{"02"}</span>
            <p>
              {t(
                "We pick the technology to suit the problem and your team, and we explain why.",
              )}
            </p>
          </div>
          <div className="aboutItem">
            <span>{"03"}</span>
            <p>
              {t(
                "Design is part of the project from day one, so the interface and the code are planned together.",
              )}
            </p>
          </div>
          <div className="aboutItem">
            <span>{"04"}</span>
            <p>
              {t(
                "After launch we stay on for updates, fixes and new features.",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
