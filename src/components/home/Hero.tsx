import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { HeroMotion } from "./HeroMotion";
import { HeroThreads } from "./HeroThreads";
import "./hero-scene.css";
import Image from "next/image";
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
                "Darasoft is a software company based in Romania. When orders, approvals and invoices live in WhatsApp, Excel and e-mail, we bring them into one web platform or mobile app, and we can look after it once it is live.",
              )}
            </p>
            <div className="heroActions">
              <Link className="cta" href={localizedPath("/contact", locale)}>
                {t("Start a project ")}
                <span>{"\u2192"}</span>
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
                <b>{t("UI/UX design")}</b>
              </div>
            </div>
          </div>
          <HeroThreads locale={locale}>
            <div className="heroProduct" id="heroProduct">
              <div className="shell heroProductInner">
                <div className="heroProductHead">
                  <div>
                    <p className="heroProductMarker">{t("Our own product")}</p>
                    <h2>{t("This is a product we built.")}</h2>
                    <p className="heroProductText">
                      {t(
                        "Darasoft Transport, our platform for transport companies: orders, trips, the fleet and drivers in one place.",
                      )}
                    </p>
                  </div>
                  <Link
                    className="heroProductLink"
                    href={localizedPath("/work/darasoft-transport", locale)}
                  >
                    {t("See Darasoft Transport")}
                    <span aria-hidden="true">{" \u2192"}</span>
                  </Link>
                </div>
                <figure className="heroShot" id="heroShot">
                  <div className="screenBar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{t("Darasoft Transport")}</span>
                  </div>
                  <Image
                    src="/work/darasoft-transport-desktop.jpg"
                    alt={t("The Darasoft Transport dashboard")}
                    width={1374}
                    height={859}
                    sizes="(max-width: 1280px) 100vw, 1100px"
                  />
                </figure>
              </div>
            </div>
          </HeroThreads>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
