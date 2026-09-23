import Link from "next/link";

export function SelectedWork() {
  return (
    <section className="work" id="work">
      <div className="shell">
        <div className="workHeader">
          <div data-reveal="">
            <p className="eyebrow">Selected work</p>
            <h2 className="sectionTitle">
              Different businesses. Different problems. No copy-paste solutions.
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            A selection of commerce, product and platform work. Each project
            gets its own visual language because the problem is different too.
          </p>
        </div>
        <div className="workStack">
          <article className="case scrollFade">
            <div className="caseInfo">
              <span className="caseNo">Case 01 / Commerce</span>
              <h3>Bulbi de Crini</h3>
              <p>
                An eCommerce experience built around seasonal discovery, clear
                product information and a frictionless buying path.
              </p>
              <div className="caseTags">
                <span>eCommerce</span>
                <span>UX</span>
                <span>Development</span>
              </div>
              <Link className="caseLink" href="/work">
                View case study ↗
              </Link>
            </div>
            <div className="caseVisual">
              <div className="flowerVisual">
                <div className="flowerBrowser">
                  <div className="browserBar">
                    <strong>Bulbi de Crini</strong>
                    <span>Shop · About · Contact</span>
                  </div>
                  <div className="flowerHero">
                    <div>
                      <small>Spring collection</small>
                      <h4>
                        Your garden
                        <br />
                        starts here.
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
              <span className="caseNo">Case 02 / SaaS</span>
              <h3>Real Estate</h3>
              <p>
                A property product concept that turns search, filtering and
                listing data into a cleaner decision-making experience.
              </p>
              <div className="caseTags">
                <span>Product</span>
                <span>UI / UX</span>
                <span>Web App</span>
              </div>
              <Link className="caseLink" href="/work">
                View case study ↗
              </Link>
            </div>
            <div className="caseVisual">
              <div className="propertyVisual">
                <div className="propertyMap">
                  <aside className="propertySide">
                    <b>MyEden</b>
                    <ul>
                      <li>Overview</li>
                      <li>Properties</li>
                      <li>Clients</li>
                      <li>Analytics</li>
                    </ul>
                  </aside>
                  <div className="propertyMain">
                    <div className="propertyTopline">
                      <strong>Properties</strong>
                      <span>Listing overview</span>
                    </div>
                    <div className="propertyCards">
                      <div className="propertyPhoto"></div>
                      <div className="propertyStats">
                        <div>
                          <strong>—</strong>
                          <span>new leads</span>
                        </div>
                        <div>
                          <strong>—</strong>
                          <span>viewings today</span>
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
              <span className="caseNo">Case 03 / Luxury commerce</span>
              <h3>Luxury Watch</h3>
              <p>
                A premium commerce concept where visual restraint, product
                detail and brand perception do most of the work.
              </p>
              <div className="caseTags">
                <span>Commerce</span>
                <span>UI Design</span>
                <span>Experience</span>
              </div>
              <Link className="caseLink" href="/work">
                View case study ↗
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
