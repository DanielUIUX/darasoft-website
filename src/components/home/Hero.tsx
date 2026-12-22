import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { HeroVideo } from "./HeroVideo";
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
      <HeroVideo />
      <div className="shell heroCopy">
        <h1>{t("Software built for your team.")}</h1>
        <div className="heroActions">
          <Link
            className="cta ctaLight"
            href={localizedPath("/contact", locale)}
          >
            {t("Start a project ")}
            <span aria-hidden="true">{"\u2192"}</span>
          </Link>
          <Link className="heroWorkLink" href={localizedPath("/work", locale)}>
            {t("See our projects")}
          </Link>
        </div>
      </div>
    </section>
  );
}
