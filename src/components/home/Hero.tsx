import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="shell heroGrid">
        <div className="heroCopy" data-reveal="">
          <p className="eyebrow">Software / Product / AI / Design</p>
          <h1 className="display">
            Software that fits the way your business{" "}
            <span className="blue">actually works.</span>
          </h1>
          <p className="bodyLg heroText">
            DaraSoft designs and develops custom software, web platforms, mobile
            apps and digital products. Strategy, UI/UX, engineering, QA, AI,
            cloud and post-launch support stay with one team.
          </p>
          <div className="heroActions">
            <Link className="cta" href="/contact">
              Start a project <span>↗</span>
            </Link>
            <Link className="textLink" href="/work">
              Explore our work <span>↓</span>
            </Link>
          </div>
          <div
            className="heroFacts"
            role="group"
            aria-label="DaraSoft capabilities"
          >
            <div className="heroFact">
              <b>Custom</b> software
            </div>
            <div className="heroFact">
              <b>Web + mobile</b> products
            </div>
            <div className="heroFact">
              <b>AI</b> & automation
            </div>
            <div className="heroFact">
              <b>End-to-end</b> delivery
            </div>
          </div>
        </div>
        <div
          className="signalStage"
          id="signalStage"
          role="group"
          data-reveal="right"
          aria-label="DaraSoft product engineering visual"
        >
          <div className="signalGrid"></div>
          <div className="signalHalo"></div>
          <div className="signalCore">
            <div className="signalTop">
              <span>DaraSoft / Build system</span>
              <span className="liveDot">
                <i></i> active
              </span>
            </div>
            <div className="circuit">
              <div className="cLine c1"></div>
              <div className="cLine c2"></div>
              <div className="cLine c3"></div>
              <div className="cLine c4"></div>
              <div className="cLine c5"></div>
            </div>
            <span className="signalTag t1">Strategy</span>
            <span className="signalTag t2">Design</span>
            <span className="signalTag t3">Engineering</span>
            <div className="signalStatement">
              <small>From idea to production</small>
              <strong>
                One system.
                <br />
                One team.
                <br />
                Built to fit.
              </strong>
              <p>
                We connect product thinking, design and engineering around the
                way the business actually runs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
