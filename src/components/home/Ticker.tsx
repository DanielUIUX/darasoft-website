import type { ReactNode } from "react";

type TickerProps = {
  trackClass: string;
  setClass: string;
  items: readonly ReactNode[];
};

/** Two identical groups form one seamless CSS-only loop. */
export function Ticker({ trackClass, setClass, items }: TickerProps) {
  return (
    <div className={trackClass} data-ticker="">
      {[false, true].map((duplicate) => (
        <div
          key={String(duplicate)}
          className={setClass}
          aria-hidden={duplicate || undefined}
        >
          {[0, 1].map((repeat) =>
            items.map((item, index) => (
              <span
                key={repeat + "-" + index}
                data-ticker-repeat={repeat || undefined}
                aria-hidden={repeat === 1 || undefined}
              >
                {item}
              </span>
            )),
          )}
        </div>
      ))}
    </div>
  );
}

export function CapabilityRibbon() {
  return (
    <div className="ribbon" role="region" tabIndex={0} aria-label="Services">
      <Ticker
        trackClass="ribbonTrack"
        setClass="ribbonSet"
        items={[
          "Web Development",
          "Mobile Apps",
          "UI / UX Design",
          "QA & Testing",
          "AI & Machine Learning",
          "DevOps & Cloud",
          "Integrations & Automation",
          "Technology Consulting",
          "Maintenance & Support",
        ]}
      />
    </div>
  );
}

export function DeliveryRail() {
  return (
    <section className="motionRail" aria-label="DaraSoft delivery rhythm">
      <div
        className="motionRailRow primary"
        role="group"
        aria-label="Delivery steps"
        tabIndex={0}
      >
        <Ticker
          trackClass="motionRailTrack"
          setClass="motionRailSet"
          items={["Discover", "Design", "Build", "Test", "Launch", "Improve"]}
        />
      </div>
      <div
        className="motionRailRow secondary"
        role="group"
        aria-label="Delivery disciplines"
        tabIndex={0}
      >
        <Ticker
          trackClass="motionRailTrack"
          setClass="motionRailSet"
          items={[
            "Strategy",
            "Product Design",
            "Engineering",
            "QA",
            "AI",
            "Cloud",
            "Automation",
          ]}
        />
      </div>
    </section>
  );
}
