import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import {
  mark,
  straightThreads,
  threadLabels,
  threadPath,
} from "@/lib/hero-scene";

/** Server-rendered as the finished Darasoft symbol; HeroMotion loosens it. */
export function HeroThreads({ locale = "en" }: { locale?: Locale }) {
  const t = getTranslator(locale);
  return (
    <div className="threadSlot" id="threadSlot">
      <svg
        className="threads"
        id="threads"
        viewBox={`0 0 ${mark.width} ${mark.height}`}
        role="img"
        aria-label={t(
          "Five loose threads, an order, an approval, stock, a schedule and an invoice, straighten into the Darasoft symbol",
        )}
      >
        <defs>
          <clipPath id="threadBodyClip">
            <circle cx="124" cy="56.5" r="112" data-thread-wipe="" />
          </clipPath>
        </defs>
        <g data-thread-mark="">
          <g clipPath="url(#threadBodyClip)" data-thread-body="">
            <path className="threadBody" d={mark.body} />
          </g>
          {/* Outside the clip, so they also cover its soft edge. */}
          {mark.nodes.map((node) => (
            <line
              className="threadChannel"
              key={node.y}
              x1="20"
              x2={node.x}
              y1={node.y}
              y2={node.y}
              strokeWidth={mark.channel}
            />
          ))}
          {straightThreads.map((points, index) => (
            <path
              className="thread"
              key={threadLabels[index]}
              d={threadPath(points)}
              strokeWidth={mark.bar}
              pathLength={1}
            />
          ))}
          {mark.nodes.map((node) => (
            <g
              className="threadNode"
              key={node.y}
              transform={`translate(${node.x} ${node.y})`}
            >
              <circle className="threadNodeRing" r={mark.nodeRing} />
              <circle className="threadNodeDot" r={mark.nodeDot} />
            </g>
          ))}
          {threadLabels.map((label) => (
            <text className="threadLabel" key={label}>
              {t(label)}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
