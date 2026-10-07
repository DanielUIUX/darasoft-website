import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { ProductVisual } from "./ProductVisual";
import Link from "next/link";
export function Hero({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="hero">
      <div className="shell heroGrid">
        <div className="heroCopy">
          <p className="eyebrow">{t("Software / Product / AI / Design")}</p>
          <h1 className="display">
            {t("Software that fits the way your business")}{" "}
            <span className="blue">{t("actually works.")}</span>
          </h1>
          <p className="bodyLg heroText">
            {t(
              "DaraSoft designs and develops custom software, web platforms, mobile apps and digital products. Strategy, UI/UX, engineering, QA, AI, cloud and post-launch support stay with one team.",
            )}
          </p>
          <div className="heroActions">
            <Link className="cta" href={localizedPath("/contact", locale)}>
              {t("Start a project ")}
              <span>{"\u2197"}</span>
            </Link>
            <Link className="textLink" href={localizedPath("/work", locale)}>
              {t("Explore our work ")}
              <span>{"\u2193"}</span>
            </Link>
          </div>
          <div
            className="heroFacts"
            role="group"
            aria-label={t("DaraSoft capabilities")}
          >
            <div className="heroFact">
              <b>{t("Custom")}</b>
              {t(" software")}
            </div>
            <div className="heroFact">
              <b>{t("Web + mobile")}</b>
              {t(" products")}
            </div>
            <div className="heroFact">
              <b>{t("AI")}</b>
              {t(" & automation")}
            </div>
            <div className="heroFact">
              <b>{t("End-to-end")}</b>
              {t(" delivery")}
            </div>
          </div>
        </div>
        <ProductVisual locale={locale} />
      </div>
    </section>
  );
}
