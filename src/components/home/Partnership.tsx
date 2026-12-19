import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";

/** Check8ge's cycle, clockwise from the top right of the ring. */
const cycle = ["Input", "Check", "Proof", "Improve"] as const;
const ring = { center: 200, radius: 150 } as const;
/** Steps sit on the ring's diagonals, so their labels never collide. */
const at = (index: number) => {
  const angle = ((45 + index * 90) * Math.PI) / 180;
  return {
    x: ring.center + ring.radius * Math.sin(angle),
    y: ring.center - ring.radius * Math.cos(angle),
  };
};

export function Partnership({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="partner">
      <div className="partnerCard scrollFade">
        <div className="partnerSignal" aria-hidden="true">
          <div className="partnerCycle">
            <svg className="cycleRing" viewBox="0 0 400 400">
              <circle
                className="cycleOuter"
                cx={ring.center}
                cy={ring.center}
                r={ring.radius + 22}
              />
              <circle
                className="cycleTrack"
                cx={ring.center}
                cy={ring.center}
                r={ring.radius}
              />
              <g className="cycleSpin">
                <circle
                  className="cycleTrail"
                  cx={ring.center}
                  cy={ring.center}
                  r={ring.radius}
                  pathLength={100}
                />
                <circle
                  className="cycleDot"
                  cx={ring.center}
                  cy={ring.center - ring.radius}
                  r="6"
                />
              </g>
              {cycle.map((step, index) => {
                const { x, y } = at(index);
                return (
                  <circle
                    className="cycleNode"
                    key={step}
                    cx={x}
                    cy={y}
                    r="4"
                  />
                );
              })}
            </svg>
            <div className="cycleCenter">
              <span className="cycleCheck" />
              <span>{t("Every check, documented")}</span>
            </div>
            {cycle.map((step, index) => {
              const { x, y } = at(index);
              return (
                <div
                  className="cycleStep"
                  key={step}
                  style={{
                    left: `${(x / (ring.center * 2)) * 100}%`,
                    top: `${(y / (ring.center * 2)) * 100}%`,
                    animationDelay: `${1 + index * 2 - 8}s`,
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {t(step)}
                </div>
              );
            })}
          </div>
        </div>
        <div className="partnerCopy">
          <p className="eyebrow">{t("Partner company")}</p>
          <h2>{t("Darasoft \u00D7 Check8ge")}</h2>
          <p>
            {t(
              "We have a long-term partnership with Check8ge. Check8ge turns operational and compliance requirements into digital checklists that teams complete, document and review.",
            )}
          </p>
          <div className="partnerChips">
            <span>{t("Compliance")}</span>
            <span>{t("Checklists")}</span>
            <span>{t("Audit trail")}</span>
          </div>
          <a href={localizedPath("https://check8ge.com/", locale)}>
            {t("Discover Check8ge \u2197")}
          </a>
        </div>
      </div>
    </section>
  );
}
