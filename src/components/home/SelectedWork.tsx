import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
export function SelectedWork({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="work" id="work">
      <div className="shell">
        <div className="workHeader">
          <div data-reveal="">
            <p className="eyebrow">{t("Selected work")}</p>
            <h2 className="sectionTitle">
              {t(
                "Different businesses. Different problems. No copy-paste solutions.",
              )}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "A selection of commerce, product and platform work. Each project gets its own visual language because the problem is different too.",
            )}
          </p>
        </div>
        <div className="workStack">
          <article className="case scrollFade">
            <div className="caseInfo">
              <span className="caseNo">{t("Case 01 / Commerce")}</span>
              <h3>{t("Bulbi de Crini")}</h3>
              <p>
                {t(
                  "An eCommerce experience built around seasonal discovery, clear product information and a frictionless buying path.",
                )}
              </p>
              <div className="caseTags">
                <span>{t("eCommerce")}</span>
                <span>{t("UX")}</span>
                <span>{t("Development")}</span>
              </div>
              <Link className="caseLink" href={localizedPath("/work", locale)}>
                {t("View case study \u2197")}
              </Link>
            </div>
            <div className="caseVisual">
              <div className="flowerVisual">
                <div className="flowerBrowser">
                  <div className="browserBar">
                    <strong>{t("Bulbi de Crini")}</strong>
                    <span>{t("Shop \u00B7 About \u00B7 Contact")}</span>
                  </div>
                  <div className="flowerHero">
                    <div>
                      <small>{t("Spring collection")}</small>
                      <h4>
                        {t("Your garden")}
                        <br />
                        {t("starts here.")}
                      </h4>
                    </div>
                    <div className="flowerArt">
                      <i className="petal p1"></i>
                      <i className="petal p2"></i>
                      <i className="petal p3"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="case scrollFade">
            <div className="caseInfo">
              <span className="caseNo">{t("Case 02 / SaaS")}</span>
              <h3>{t("Real Estate")}</h3>
              <p>
                {t(
                  "A property product concept that turns search, filtering and listing data into a cleaner decision-making experience.",
                )}
              </p>
              <div className="caseTags">
                <span>{t("Product")}</span>
                <span>{t("UI / UX")}</span>
                <span>{t("Web App")}</span>
              </div>
              <Link className="caseLink" href={localizedPath("/work", locale)}>
                {t("View case study \u2197")}
              </Link>
            </div>
            <div className="caseVisual">
              <div className="propertyVisual">
                <div className="propertyMap">
                  <aside className="propertySide">
                    <b>{t("MyEden")}</b>
                    <ul>
                      <li>{t("Overview")}</li>
                      <li>{t("Properties")}</li>
                      <li>{t("Clients")}</li>
                      <li>{t("Analytics")}</li>
                    </ul>
                  </aside>
                  <div className="propertyMain">
                    <div className="propertyTopline">
                      <strong>{t("Properties")}</strong>
                      <span>{t("Listing overview")}</span>
                    </div>
                    <div className="propertyCards">
                      <div className="propertyPhoto"></div>
                      <div className="propertyStats">
                        <div>
                          <strong>{"\u2014"}</strong>
                          <span>{t("new leads")}</span>
                        </div>
                        <div>
                          <strong>{"\u2014"}</strong>
                          <span>{t("viewings today")}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="case scrollFade">
            <div className="caseInfo">
              <span className="caseNo">{t("Case 03 / Luxury commerce")}</span>
              <h3>{t("Luxury Watch")}</h3>
              <p>
                {t(
                  "A premium commerce concept where visual restraint, product detail and brand perception do most of the work.",
                )}
              </p>
              <div className="caseTags">
                <span>{t("Commerce")}</span>
                <span>{t("UI Design")}</span>
                <span>{t("Experience")}</span>
              </div>
              <Link className="caseLink" href={localizedPath("/work", locale)}>
                {t("View case study \u2197")}
              </Link>
            </div>
            <div className="caseVisual">
              <div className="watchVisual">
                <div className="watchMock"></div>
                <div className="watchCrown"></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
