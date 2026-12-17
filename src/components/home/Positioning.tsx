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
          <p className="eyebrow">{t("How we work")}</p>
          <p className="bodyMd">
            {t("Three habits we keep on every project.")}
          </p>
        </div>
        <div className="positioningStatement scrollFade">
          <div className="positioningLine">
            <span>{"01"}</span>
            <strong>
              {t(
                "We talk to the people who will use the software before we design a single screen.",
              )}
            </strong>
          </div>
          <div className="positioningLine">
            <span>{"02"}</span>
            <strong>
              {t(
                "The designer and the developer work on the same task, in the same week.",
              )}
            </strong>
          </div>
          <div className="positioningLine">
            <span>{"03"}</span>
            <strong>
              {t(
                "Every few weeks you get a working version to click through and comment on.",
              )}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
