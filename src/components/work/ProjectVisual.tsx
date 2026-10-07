import type { Project } from "@/lib/projects";

export function ProjectVisual({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <figure
      className={`portfolioVisual visual-${project.visual}${detail ? " visual-detail" : ""}`}
    >
      <div className="portfolioCanvas" aria-hidden="true">
        {project.visual === "transport" ? (
          <div className="fleetInterface">
            <div className="fleetChrome">
              <strong>DaraSoft Transport</strong>
              <span>Operations workspace</span>
            </div>
            <div className="fleetBody">
              <div className="fleetSidebar">
                <span>Dashboard</span>
                <strong>Fleet control</strong>
                <span>Trips</span>
                <span>Fleet</span>
                <span>Drivers</span>
                <span>Documents</span>
              </div>
              <div className="fleetMap">
                <div className="mapHeading">
                  <strong>Fleet control</strong>
                  <span>Map / Operations</span>
                </div>
                <div className="mapRoute" />
                <div className="mapPoint pointOne" />
                <div className="mapPoint pointTwo" />
                <div className="mapPoint pointThree" />
                <span className="mapLabel">Trips ↗</span>
                <div className="mapLegend">
                  <span>Planning</span>
                  <span>Operations</span>
                </div>
              </div>
            </div>
            <div className="fleetDock">
              <span>Maintenance</span>
              <span>Compliance</span>
              <span>Costs &amp; reports</span>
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
              <span>Pin Tiler</span>
              <strong>
                Product.
                <br />
                Pattern.
                <br />
                Perspective.
              </strong>
              <div className="tileSwatches">
                <i />
                <i />
                <i />
              </div>
              <span>Commerce / Product experience</span>
            </div>
          </div>
        ) : project.visual === "botanical" ? (
          <div className="botanicalComposition">
            <span>Bulbi de Crini</span>
            <div className="botanicalShape">
              <i />
              <i />
              <i />
              <i />
            </div>
            <strong>
              Room
              <br />
              to grow.
            </strong>
            <span>Digital commerce</span>
          </div>
        ) : (
          <div className="mediaComposition">
            <div className="mediaChrome">
              <span>Eldad</span>
              <span>Web / Media</span>
            </div>
            <div className="mediaFrame">
              <span className="mediaSymbol">↗</span>
              <strong>
                A space
                <br />
                for media.
              </strong>
            </div>
            <div className="mediaBaseline">
              <span>Streaming experience</span>
              <span>—</span>
            </div>
          </div>
        )}
      </div>
      <figcaption>
        {project.visual === "transport"
          ? "UI-inspired concept composition — not a live fleet or production screenshot."
          : "Editorial composition — not a product screenshot."}
      </figcaption>
    </figure>
  );
}
