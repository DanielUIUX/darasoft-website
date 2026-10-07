/** Lightweight interface composition, with no client data or invented metrics. */
export function ProductVisual() {
  return (
    <div
      className="productStage"
      id="productStage"
      role="group"
      aria-label="Custom web platform, mobile application and AI automation"
      data-reveal=""
    >
      <div className="productBackdrop" aria-hidden="true" />
      <p className="productOverline">From idea to product</p>
      <div className="productBrowser productLayer">
        <div className="productChrome">
          <span className="windowDots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Platform</span>
          <span aria-hidden="true">↗</span>
        </div>
        <div className="platformBody">
          <p className="productLabel">Custom web platform</p>
          <div className="platformHeading">
            <strong>Workflow</strong>
            <span className="interfaceSymbol" aria-hidden="true">
              ↗
            </span>
          </div>
          <div className="platformTabs">
            <span>Workspace</span>
            <span>Activity</span>
          </div>
          <div className="platformRow">
            <span>
              <i aria-hidden="true" />
              Design
            </span>
            <span>Interface</span>
          </div>
          <div className="platformRow active">
            <span>
              <i aria-hidden="true" />
              Build
            </span>
            <span>Development</span>
          </div>
          <div className="platformRow">
            <span>
              <i aria-hidden="true" />
              Deploy
            </span>
            <span>Release</span>
          </div>
        </div>
      </div>
      <div className="productPhone productLayer">
        <div className="phoneSpeaker" aria-hidden="true" />
        <p className="productLabel">Mobile application</p>
        <strong className="phoneTitle">Workflow</strong>
        <div className="phoneTask">
          <span className="phoneCheck" aria-hidden="true">
            ✓
          </span>
          <span>Design</span>
        </div>
        <div className="phoneTask current">
          <span className="phoneCheck" aria-hidden="true">
            ↗
          </span>
          <span>Build</span>
        </div>
        <div className="phoneTask">
          <span className="phoneCheck" aria-hidden="true">
            ○
          </span>
          <span>Deploy</span>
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
          <strong>AI / Automation</strong>
        </div>
        <div className="automationFlow">
          <span>Input</span>
          <i aria-hidden="true">→</i>
          <span className="aiNode">AI</span>
          <i aria-hidden="true">→</i>
          <span>Action</span>
        </div>
        <div className="automationSignal" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}
