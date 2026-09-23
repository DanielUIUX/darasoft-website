export function Process() {
  return (
    <section className="process" id="process">
      <div className="shell">
        <div className="processHead">
          <div data-reveal="">
            <p className="eyebrow">Process</p>
            <h2 className="sectionTitle">
              A straightforward process, with fewer surprises.
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            Every project is different, but the delivery rhythm stays clear:
            understand, design, build, verify, improve.
          </p>
        </div>
        <div className="processLine scrollFade">
          <article className="step">
            <span>01</span>
            <h3>Discover</h3>
            <p>
              Understand the problem, the people involved, constraints and what
              success actually means.
            </p>
          </article>
          <article className="step">
            <span>02</span>
            <h3>Design</h3>
            <p>
              Turn workflows into clear information architecture, UX, UI and a
              shared product direction.
            </p>
          </article>
          <article className="step">
            <span>03</span>
            <h3>Build</h3>
            <p>
              Develop the product with maintainable code, sensible architecture
              and frequent review points.
            </p>
          </article>
          <article className="step">
            <span>04</span>
            <h3>Verify</h3>
            <p>
              Test the important flows, edge cases, responsive behavior,
              performance and release readiness.
            </p>
          </article>
          <article className="step">
            <span>05</span>
            <h3>Launch & improve</h3>
            <p>
              Release with confidence, observe real use and continue improving
              where the product needs it.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
