import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
export function Process({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="process" id="process">
      <div className="shell">
        <div className="processHead">
          <div data-reveal="">
            <p className="eyebrow">{t("How we work")}</p>
            <h2 className="sectionTitle">
              {t(
                "A small team. You talk to the people who build your product.",
              )}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "No account managers in between and no passing the project from one supplier to another: design, development, testing and hosting stay with us.",
            )}
          </p>
        </div>
        <div className="processLine scrollFade">
          <article className="step">
            <span>{"01"}</span>
            <h3>{t("Discover")}</h3>
            <p>
              {t(
                "We talk to the people involved, look at how the work is done today and agree on what the first version must do.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"02"}</span>
            <h3>{t("Design")}</h3>
            <p>
              {t(
                "Flows, wireframes, then the final interface. You see and approve each step.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"03"}</span>
            <h3>{t("Build")}</h3>
            <p>
              {t(
                "Development in short cycles, with a working version to review every few weeks.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"04"}</span>
            <h3>{t("Verify")}</h3>
            <p>
              {t(
                "We test the main flows, the unusual cases, phones and slow connections before anything goes live.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"05"}</span>
            <h3>{t("Launch & improve")}</h3>
            <p>
              {t(
                "We launch, watch how people use the product and fix or improve what needs it.",
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
