/**
 * Geometry for the homepage hero.
 *
 * The mark is measured from public/brand/darasoft-logo.png (1 unit = 1 source
 * pixel, symbol only, 133 x 113). Replace these values with the official vector
 * paths when the SVG is available; nothing else depends on how they were drawn.
 */
export const mark = {
  width: 133,
  height: 113,
  bar: 13,
  /** Solid right-hand shape. Its left edge hides behind the rounded bars. */
  body: "M41 0H87C107 0 133 20.5 133 56.5C133 92.5 107 113 87 113H41Z",
  /** The point the camera travels into. */
  focus: { x: 88, y: 56.5 },
  bars: [
    { y: 6.5, from: 40.5, to: 86 },
    { y: 32.75, from: 6.5, to: 117 },
    { y: 57.5, from: 23.5, to: 124 },
    { y: 83, from: 6.5, to: 117 },
    { y: 106.5, from: 40.5, to: 86 },
  ],
  nodes: [
    { x: 73, y: 19.5 },
    { x: 105, y: 45.25 },
    { x: 105, y: 70.25 },
    { x: 75.5, y: 95.5 },
  ],
  nodeRing: 9.4,
  nodeDot: 4.4,
  /** Slightly over the gap, so the bars above always cover its edges. */
  channel: 14,
} as const;

export const threadLabels = [
  "The order, on WhatsApp",
  "The approval, by phone",
  "The stock, in Excel",
  "The schedule, in a notebook",
  "The invoice, by email",
] as const;

export type Point = { x: number; y: number };

const steps = 26;

/** Loose state, in fractions of the mark's box. Hand-placed, then looped. */
const loose = [
  {
    start: [0.02, 0.02],
    end: [1.16, 0.3],
    at: [0.6, 0.4],
    r: [0.3, 0.26],
    phase: 3.5,
    turn: 0.62,
  },
  {
    start: [-0.1, 0.36],
    end: [1.1, 0.88],
    at: [0.68, 0.56],
    r: [0.24, 0.36],
    phase: 2.7,
    turn: -0.56,
  },
  {
    start: [0.08, 0.64],
    end: [0.98, -0.12],
    at: [0.58, 0.6],
    r: [0.36, 0.2],
    phase: 3.1,
    turn: 0.5,
  },
  {
    start: [-0.08, 0.88],
    end: [1.18, 0.6],
    at: [0.74, 0.42],
    r: [0.2, 0.3],
    phase: 2.2,
    turn: 0.66,
  },
  {
    start: [0.12, 1.12],
    end: [0.84, 1.14],
    at: [0.52, 0.5],
    r: [0.28, 0.34],
    phase: 2.6,
    turn: 0.58,
  },
] as const;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Averages neighbours while keeping both ends, so no thread has a kink.
 * `passes` may be fractional, which keeps the change continuous on scroll.
 */
export function relax(points: readonly Point[], passes: number): Point[] {
  let current = [...points];
  for (let left = passes; left > 0; left--) {
    const weight = Math.min(1, left) / 4;
    current = current.map((point, index) => {
      const before = current[index - 1];
      const after = current[index + 1];
      if (!before || !after) return point;
      return {
        x: point.x + (before.x + after.x - 2 * point.x) * weight,
        y: point.y + (before.y + after.y - 2 * point.y) * weight,
      };
    });
  }
  return current;
}

export const looseThreads: readonly Point[][] = loose.map((thread) =>
  relax(
    Array.from({ length: steps + 1 }, (_, index) => {
      const u = index / steps;
      // Blend start -> loops -> end so each thread stays one continuous line.
      const inLoop = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.95;
      const angle = thread.phase + thread.turn * index;
      const line = {
        x: lerp(thread.start[0], thread.end[0], u),
        y: lerp(thread.start[1], thread.end[1], u),
      };
      const loop = {
        x: thread.at[0] + Math.cos(angle) * thread.r[0] + (u - 0.5) * 0.3,
        y: thread.at[1] + Math.sin(angle) * thread.r[1],
      };
      return {
        x: lerp(line.x, loop.x, inLoop) * mark.width,
        y: lerp(line.y, loop.y, inLoop) * mark.height,
      };
    }),
    2,
  ),
);

export const straightThreads: readonly Point[][] = mark.bars.map((bar) =>
  Array.from({ length: steps + 1 }, (_, index) => ({
    x: lerp(bar.from, bar.to, index / steps),
    y: bar.y,
  })),
);

const f = (value: number) => value.toFixed(2);

/** Catmull-Rom through the points, written as cubic Beziers. */
export function threadPath(points: readonly Point[]) {
  let d = `M${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] ?? points[i];
    const b = points[i];
    const c = points[i + 1];
    const e = points[i + 2] ?? c;
    d += `C${f(b.x + (c.x - a.x) / 6)} ${f(b.y + (c.y - a.y) / 6)} ${f(c.x - (e.x - b.x) / 6)} ${f(c.y - (e.y - b.y) / 6)} ${f(c.x)} ${f(c.y)}`;
  }
  return d;
}

/* ---------- One order, through the whole company ---------- */

export const flow = { width: 715, height: 410, lane: 82 } as const;

export const lanes = [
  "Client",
  "Sales",
  "Warehouse",
  "Delivery",
  "Accounting",
] as const;

const laneY = (lane: number) => flow.lane * (lane + 0.5);

/** The order returns to the client before it can be invoiced. */
const visits = [
  { name: "Request", lane: 0, x: 196, dx: 0, dy: 29, anchor: "middle" },
  { name: "Approved", lane: 1, x: 290, dx: 0, dy: 29, anchor: "middle" },
  { name: "Reserved", lane: 2, x: 385, dx: 0, dy: 29, anchor: "middle" },
  { name: "Scheduled", lane: 3, x: 480, dx: 0, dy: 29, anchor: "middle" },
  { name: "Received", lane: 0, x: 575, dx: 0, dy: -17, anchor: "middle" },
  { name: "Invoiced", lane: 4, x: 668, dx: -18, dy: 6, anchor: "end" },
] as const;

const corner = 20;

/** Across the current lane, a rounded turn, then along to the next lane. */
const routePoints: Point[] = [{ x: visits[0].x, y: laneY(visits[0].lane) }];
const visitIndex = [0];
visits.slice(1).forEach((visit, index) => {
  const fromY = laneY(visits[index].lane);
  const toY = laneY(visit.lane);
  const direction = Math.sign(toY - fromY);
  for (let step = 0; step <= 10; step++) {
    const angle = (step / 10) * (Math.PI / 2);
    routePoints.push({
      x: visit.x - corner + Math.sin(angle) * corner,
      y: fromY + direction * (1 - Math.cos(angle)) * corner,
    });
  }
  routePoints.push({ x: visit.x, y: toY });
  visitIndex.push(routePoints.length - 1);
});

const lengths = [0];
for (let index = 1; index < routePoints.length; index++) {
  const a = routePoints[index - 1];
  const b = routePoints[index];
  lengths.push(lengths[index - 1] + Math.hypot(b.x - a.x, b.y - a.y));
}
const total = lengths[lengths.length - 1];

export const routePath = `M${routePoints.map((p) => `${f(p.x)} ${f(p.y)}`).join("L")}`;

export const stops = visits.map((visit, index) => ({
  ...visit,
  y: laneY(visit.lane),
  at: lengths[visitIndex[index]] / total,
}));

export function pointOnRoute(progress: number): Point {
  const distance = Math.min(1, Math.max(0, progress)) * total;
  const index = Math.max(
    1,
    lengths.findIndex((length) => length >= distance - 0.001),
  );
  const a = routePoints[index - 1];
  const b = routePoints[index];
  const t =
    (distance - lengths[index - 1]) / (lengths[index] - lengths[index - 1]);
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

/** `stop`: the visit that closes the record. */
export const orderRecords = [
  {
    title: "Order",
    before: "was on WhatsApp",
    stop: 0,
    pending: "sent by the client",
    done: "sent by the client",
  },
  {
    title: "Approval",
    before: "was a phone call",
    stop: 1,
    pending: "waiting for an answer",
    done: "approved by the manager",
  },
  {
    title: "Stock",
    before: "was in Excel",
    stop: 2,
    pending: "being checked",
    done: "reserved in the warehouse",
  },
  {
    title: "Schedule",
    before: "was in a notebook",
    stop: 3,
    pending: "no date yet",
    done: "Thursday, at 10:00",
  },
  {
    title: "Invoice",
    before: "was in an inbox",
    stop: 5,
    pending: "goes out after delivery",
    done: "sent to the client",
  },
] as const;
