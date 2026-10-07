import { ProductVisual } from "./ProductVisual";
import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="shell heroGrid">
        <div className="heroCopy">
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
        <ProductVisual />
      </div>
    </section>
  );
}
