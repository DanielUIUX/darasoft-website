import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import Image from "next/image";
import "./work.css";
export function ProjectVisual({
  project,
  detail = false,
  locale = "en",
}: {
  project: Project;
  detail?: boolean;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const image = detail ? (project.hero ?? project.cover) : project.cover;
  if (image) {
    return (
      <figure
        className={`portfolioVisual portfolioPhoto${detail ? " visual-detail" : ""}`}
      >
        <Image
          src={image}
          alt={t(project.name)}
          fill
          sizes={
            detail
              ? "(max-width: 1440px) 100vw, 1440px"
              : "(max-width: 860px) 100vw, 60vw"
          }
        />
      </figure>
    );
  }
  return (
    <figure
      className={`portfolioVisual visual-${project.visual}${detail ? " visual-detail" : ""}`}
    >
      <div className="portfolioCanvas" aria-hidden="true">
        {t(
          project.visual === "transport" ? (
            <div className="fleetInterface">
              <div className="fleetChrome">
                <strong>{t("Darasoft Transport")}</strong>
                <span>{t("Operations workspace")}</span>
              </div>
              <div className="fleetBody">
                <div className="fleetSidebar">
                  <span>{t("Dashboard")}</span>
                  <strong>{t("Fleet control")}</strong>
                  <span>{t("Trips")}</span>
                  <span>{t("Fleet")}</span>
                  <span>{t("Drivers")}</span>
                  <span>{t("Documents")}</span>
                </div>
                <div className="fleetMap">
                  <div className="mapHeading">
                    <strong>{t("Fleet control")}</strong>
                    <span>{t("Map / Operations")}</span>
                  </div>
                  <div className="mapRoute" />
                  <div className="mapPoint pointOne" />
                  <div className="mapPoint pointTwo" />
                  <div className="mapPoint pointThree" />
                  <span className="mapLabel">{t("Trips \u2197")}</span>
                  <div className="mapLegend">
                    <span>{t("Planning")}</span>
                    <span>{t("Operations")}</span>
                  </div>
                </div>
              </div>
              <div className="fleetDock">
                <span>{t("Maintenance")}</span>
                <span>{t("Compliance")}</span>
                <span>{t("Costs & reports")}</span>
              </div>
            </div>
          ) : project.visual === "tiles" ? (
            <div className="tileComposition">
              <div className="tileSample">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="tileProduct">
                <span>{t("Pin Tiler")}</span>
                <strong>
                  {t("Product.")}
                  <br />
                  {t("Pattern.")}
                  <br />
                  {t("Perspective.")}
                </strong>
                <div className="tileSwatches">
                  <i />
                  <i />
                  <i />
                </div>
                <span>{t("Commerce / Product experience")}</span>
              </div>
            </div>
          ) : project.visual === "botanical" ? (
            <div className="botanicalComposition">
              <span>{t("Bulbi de Crini")}</span>
              <div className="botanicalShape">
                <i />
                <i />
                <i />
                <i />
              </div>
              <strong>
                {t("Room")}
                <br />
                {t("to grow.")}
              </strong>
              <span>{t("Digital commerce")}</span>
            </div>
          ) : (
            <div className="mediaComposition">
              <div className="mediaChrome">
                <span>{t("Eldad")}</span>
                <span>{t("Web / Media")}</span>
              </div>
              <div className="mediaFrame">
                <span className="mediaSymbol">{"\u2197"}</span>
                <strong>
                  {t("A space")}
                  <br />
                  {t("for media.")}
                </strong>
              </div>
              <div className="mediaBaseline">
                <span>{t("Streaming experience")}</span>
                <span>{"\u00B7"}</span>
              </div>
            </div>
          ),
        )}
      </div>
      <figcaption>{t("Illustration.")}</figcaption>
    </figure>
  );
}
