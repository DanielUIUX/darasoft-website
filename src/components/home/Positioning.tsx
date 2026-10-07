import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
export function Positioning({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="positioning">
      <div className="shell positioningGrid">
        <div className="positioningSide" data-reveal="left">
          <p className="eyebrow">{t("How we think")}</p>
          <p className="bodyMd">
            {t(
              "The technology changes. The job stays simple: understand the business, design the right system, build it well and keep improving it.",
            )}
          </p>
        </div>
        <div className="positioningStatement scrollFade">
          <div className="positioningLine">
            <span>{"01"}</span>
            <strong>
              {t("We start with the ")}
              <em>{t("workflow")}</em>
              {t(", not the framework.")}
            </strong>
          </div>
          <div className="positioningLine">
            <span>{"02"}</span>
            <strong>
              {t("Design and engineering work ")}
              <em>{t("together")}</em>
              {t(", not in separate silos.")}
            </strong>
          </div>
          <div className="positioningLine">
            <span>{"03"}</span>
            <strong>
              {t("The result should feel specific to your company \u2014")}{" "}
              <em>{t("not like a template.")}</em>
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
