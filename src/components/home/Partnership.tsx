import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import Image from "next/image";
import "./partnership.css";

/** Check8ge, shown through its own product, logo and colours. */
export function Partnership({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="partner" aria-labelledby="partner-title">
      <div className="shell partnerInner">
        <div data-reveal="">
          <p className="eyebrow">{t("Partner company")}</p>
          <div className="partnerLogos">
            <Image
              src="/brand/darasoft-logo.png"
              alt={t("Darasoft")}
              width={470}
              height={114}
              sizes="160px"
            />
            <span aria-hidden="true">{"\u00D7"}</span>
            <Image
              src="/partners/check8ge.png"
              alt={t("Check8ge")}
              width={777}
              height={176}
              sizes="170px"
            />
          </div>
          <h2 id="partner-title">
            {t(
              "Check8ge turns an ISO standard into a checklist your team completes on the phone.",
            )}
          </h2>
          <p className="partnerText">
            {t(
              "Each requirement becomes a step to check. People complete it on site, with photos and notes, and the results stay in one place. We have a long-term partnership with the Check8ge team.",
            )}
          </p>
          <a
            className="partnerLink"
            href="https://check8ge.com/"
            target="_blank"
            rel="noopener"
          >
            {t("Discover Check8ge \u2197")}
          </a>
        </div>
        <figure className="partnerShot" data-reveal="">
          <Image
            src="/partners/check8ge-app.png"
            alt={t(
              "Check8ge on a laptop, with the workflow editor, and on a phone, with the list of checks",
            )}
            width={2235}
            height={1328}
            sizes="(max-width: 960px) 100vw, 820px"
          />
        </figure>
      </div>
    </section>
  );
}
