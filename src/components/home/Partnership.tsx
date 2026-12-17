import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
export function Partnership({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="partner">
      <div className="shell partnerCard scrollFade">
        <div className="partnerSignal">
          <div className="partnerLock">
            <b>{t("Darasoft")}</b>
            <span>{"\u00D7"}</span>
            <strong>{t("Check8ge")}</strong>
          </div>
          <div className="flow">
            <i className="flowLine l1"></i>
            <i className="flowLine l2"></i>
            <i className="flowLine l3"></i>
            <div className="flowNode n1">{t("Input")}</div>
            <div className="flowNode n2">{t("Check")}</div>
            <div className="flowNode n3">{t("Proof")}</div>
            <div className="flowNode n4">{t("Improve")}</div>
          </div>
        </div>
        <div className="partnerCopy">
          <p className="eyebrow">{t("Partnership")}</p>
          <h2>{t("Darasoft \u00D7 Check8ge")}</h2>
          <p>
            {t(
              "We have a long-term partnership with Check8ge. Check8ge turns operational and compliance requirements into digital checklists that teams complete, document and review.",
            )}
          </p>
          <div className="partnerChips">
            <span>{t("Compliance")}</span>
            <span>{t("Checklists")}</span>
            <span>{t("Audit trail")}</span>
          </div>
          <a href={localizedPath("https://check8ge.com/", locale)}>
            {t("Discover Check8ge \u2197")}
          </a>
        </div>
      </div>
    </section>
  );
}
