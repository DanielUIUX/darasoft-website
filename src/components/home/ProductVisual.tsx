import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
/** Lightweight interface composition, with no client data or invented metrics. */
export function ProductVisual({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <div
      className="productStage"
      id="productStage"
      role="group"
      aria-label={t(
        "Custom web platform, mobile application and AI automation",
      )}
      data-reveal=""
    >
      <div className="productBackdrop" aria-hidden="true" />
      <p className="productOverline">{t("From idea to product")}</p>
      <div className="productBrowser productLayer">
        <div className="productChrome">
          <span className="windowDots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{t("Platform")}</span>
          <span aria-hidden="true">{"\u2197"}</span>
        </div>
        <div className="platformBody">
          <p className="productLabel">{t("Custom web platform")}</p>
          <div className="platformHeading">
            <strong>{t("Workflow")}</strong>
            <span className="interfaceSymbol" aria-hidden="true">
              {"\u2197"}
            </span>
          </div>
          <div className="platformTabs">
            <span>{t("Workspace")}</span>
            <span>{t("Activity")}</span>
          </div>
          <div className="platformRow">
            <span>
              <i aria-hidden="true" />
              {t("Design")}
            </span>
            <span>{t("Interface")}</span>
          </div>
          <div className="platformRow active">
            <span>
              <i aria-hidden="true" />
              {t("Build")}
            </span>
            <span>{t("Development")}</span>
          </div>
          <div className="platformRow">
            <span>
              <i aria-hidden="true" />
              {t("Deploy")}
            </span>
            <span>{t("Release")}</span>
          </div>
        </div>
      </div>
      <div className="productPhone productLayer">
        <div className="phoneSpeaker" aria-hidden="true" />
        <p className="productLabel">{t("Mobile application")}</p>
        <strong className="phoneTitle">{t("Workflow")}</strong>
        <div className="phoneTask">
          <span className="phoneCheck" aria-hidden="true">
            {"\u2713"}
          </span>
          <span>{t("Design")}</span>
        </div>
        <div className="phoneTask current">
          <span className="phoneCheck" aria-hidden="true">
            {"\u2197"}
          </span>
          <span>{t("Build")}</span>
        </div>
        <div className="phoneTask">
          <span className="phoneCheck" aria-hidden="true">
            {"\u25CB"}
          </span>
          <span>{t("Deploy")}</span>
        </div>
        <div className="phoneNavigation" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="productAutomation productLayer">
        <div className="automationHeading">
          <span className="automationIndicator" aria-hidden="true" />
          <strong>{t("AI / Automation")}</strong>
        </div>
        <div className="automationFlow">
          <span>{t("Input")}</span>
          <i aria-hidden="true">{"\u2192"}</i>
          <span className="aiNode">{t("AI")}</span>
          <i aria-hidden="true">{"\u2192"}</i>
          <span>{t("Action")}</span>
        </div>
        <div className="automationSignal" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}
