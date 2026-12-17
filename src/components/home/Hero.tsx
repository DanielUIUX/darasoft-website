import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { HeroMotion } from "./HeroMotion";
import { HeroThreads } from "./HeroThreads";
import { OrderWindow } from "./OrderWindow";
import "./hero-scene.css";
import Link from "next/link";
export function Hero({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="hero heroScene" id="heroScene">
      <div className="heroStage">
        <div className="shell heroGrid">
          <div className="heroCopy">
            <h1 className="display">
              {t("We build the software")}{" "}
              <span className="blue">{t("your team uses every day.")}</span>
            </h1>
            <p className="bodyLg heroText">
              {t(
                "Darasoft is a software company based in Romania. When orders, approvals and invoices live in WhatsApp, Excel and e-mail, we bring them into one web platform or mobile app, and we look after it once it is live.",
              )}
            </p>
            <div className="heroActions">
              <Link className="cta" href={localizedPath("/contact", locale)}>
                {t("Start a project ")}
                <span>{"\u2197"}</span>
              </Link>
              <Link className="textLink" href={localizedPath("/work", locale)}>
                {t("See our projects ")}
                <span>{"\u2193"}</span>
              </Link>
            </div>
            <div
              className="heroFacts"
              role="group"
              aria-label={t("Darasoft capabilities")}
            >
              <div className="heroFact">
                <b>{t("Web platforms")}</b>
              </div>
              <div className="heroFact">
                <b>{t("Mobile apps")}</b>
              </div>
              <div className="heroFact">
                <b>{t("Online stores")}</b>
              </div>
              <div className="heroFact">
                <b>{t("Support after launch")}</b>
              </div>
            </div>
          </div>
          <HeroThreads locale={locale} />
        </div>
        <div className="heroProduct" id="heroProduct">
          <figure className="shell heroProductInner">
            <h2>{t("The whole order, in one place.")}</h2>
            <OrderWindow locale={locale} />
            <figcaption>
              {t("An example flow. Yours follows the way your company works.")}
            </figcaption>
          </figure>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
