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
            <p className="eyebrow">{t("Process")}</p>
            <h2 className="sectionTitle">
              {t("A straightforward process, with fewer surprises.")}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "Every project is different, but the delivery rhythm stays clear: understand, design, build, verify, improve.",
            )}
          </p>
        </div>
        <div className="processLine scrollFade">
          <article className="step">
            <span>{"01"}</span>
            <h3>{t("Discover")}</h3>
            <p>
              {t(
                "Understand the problem, the people involved, constraints and what success actually means.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"02"}</span>
            <h3>{t("Design")}</h3>
            <p>
              {t(
                "Turn workflows into clear information architecture, UX, UI and a shared product direction.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"03"}</span>
            <h3>{t("Build")}</h3>
            <p>
              {t(
                "Develop the product with maintainable code, sensible architecture and frequent review points.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"04"}</span>
            <h3>{t("Verify")}</h3>
            <p>
              {t(
                "Test the important flows, edge cases, responsive behavior, performance and release readiness.",
              )}
            </p>
          </article>
          <article className="step">
            <span>{"05"}</span>
            <h3>{t("Launch & improve")}</h3>
            <p>
              {t(
                "Release with confidence, observe real use and continue improving where the product needs it.",
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
