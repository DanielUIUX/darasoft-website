import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import { processSteps } from "@/lib/process-steps";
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
          {processSteps.map(({ title, text }, index) => (
            <article className="step" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
