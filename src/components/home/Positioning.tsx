export function Positioning() {
  return (
    <section className="positioning">
      <div className="shell positioningGrid">
        <div className="positioningSide" data-reveal="left">
          <p className="eyebrow">How we think</p>
          <p className="bodyMd">
            The technology changes. The job stays simple: understand the
            business, design the right system, build it well and keep improving
            it.
          </p>
        </div>
        <div className="positioningStatement scrollFade">
          <div className="positioningLine">
            <span>01</span>
            <strong>
              We start with the <em>workflow</em>, not the framework.
            </strong>
          </div>
          <div className="positioningLine">
            <span>02</span>
            <strong>
              Design and engineering work <em>together</em>, not in separate
              silos.
            </strong>
          </div>
          <div className="positioningLine">
            <span>03</span>
            <strong>
              The result should feel specific to your company —{" "}
              <em>not like a template.</em>
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
