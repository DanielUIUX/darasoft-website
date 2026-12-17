import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import { flow, lanes, orderRecords, routePath, stops } from "@/lib/hero-scene";

/**
 * One order crossing every department. Rendered in its finished state, so it is
 * complete without JavaScript; HeroMotion only rewinds it.
 */
export function OrderWindow({ locale = "en" }: { locale?: Locale }) {
  const t = getTranslator(locale);
  const end = stops[stops.length - 1];
  return (
    <div className="orderWindow" id="orderWindow" aria-hidden="true">
      <div className="orderHeader">
        <strong>
          {t("Request")}
          <svg viewBox="0 0 28 10" width="28" height="10">
            <path d="M0 5H20" />
            <circle cx="23" cy="5" r="3.4" />
          </svg>
          {t("Invoice")}
        </strong>
        <span className="orderStatus" data-order-status="" data-done="true">
          <span>{t("In progress")}</span>
          <span>{t("Closed")}</span>
        </span>
      </div>
      <div className="orderBody">
        <svg className="orderFlow" viewBox={`0 0 ${flow.width} ${flow.height}`}>
          {lanes.map((lane, index) => (
            <g key={lane} transform={`translate(0 ${index * flow.lane})`}>
              {index ? (
                <line className="flowDivider" x1="-400" x2="1200" />
              ) : null}
              <text className="flowLane" x="24" y={flow.lane / 2 + 6}>
                {t(lane)}
              </text>
            </g>
          ))}
          <path className="flowRouteBase" d={routePath} />
          <path
            className="flowRouteDone"
            d={routePath}
            pathLength={1}
            data-order-route=""
          />
          {stops.map((stop) => (
            <g
              className="flowStop"
              key={stop.name}
              transform={`translate(${stop.x} ${stop.y})`}
              data-order-stop={stop.at}
              data-done="true"
            >
              <circle r="6" />
              <text x={stop.dx} y={stop.dy} textAnchor={stop.anchor}>
                {t(stop.name)}
              </text>
            </g>
          ))}
          <g data-order-marker="" transform={`translate(${end.x} ${end.y})`}>
            <circle className="flowMarkerRing" r="13" />
            <circle className="flowMarker" r="6.2" />
          </g>
        </svg>
        <ul className="orderRecords">
          {orderRecords.map((record) => (
            <li
              key={record.title}
              data-order-at={stops[record.stop].at}
              data-done="true"
            >
              <i />
              <div>
                <b>{t(record.title)}</b>
                <small>{t(record.before)}</small>
              </div>
              <p>
                <span>{t(record.pending)}</span>
                <span>{t(record.done)}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
