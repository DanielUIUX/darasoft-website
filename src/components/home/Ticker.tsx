import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import { Ticker } from "./TickerTrack";
export function CapabilityRibbon({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <div
      className="ribbon"
      role="region"
      tabIndex={0}
      aria-label={t("Services")}
    >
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
        ].map(t)}
      />
    </div>
  );
}
export function DeliveryRail({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="motionRail" aria-label={t("Darasoft delivery rhythm")}>
      <div
        className="motionRailRow primary"
        role="group"
        aria-label={t("Delivery steps")}
        tabIndex={0}
      >
        <Ticker
          trackClass="motionRailTrack"
          setClass="motionRailSet"
          items={[
            "Discover",
            "Design",
            "Build",
            "Test",
            "Launch",
            "Improve",
          ].map(t)}
        />
      </div>
      <div
        className="motionRailRow secondary"
        role="group"
        aria-label={t("Delivery disciplines")}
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
          ].map(t)}
        />
      </div>
    </section>
  );
}
