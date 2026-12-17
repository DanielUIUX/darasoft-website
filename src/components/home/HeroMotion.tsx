"use client";

import { useEffect } from "react";
import {
  looseThreads,
  mark,
  pointOnRoute,
  relax,
  straightThreads,
  threadPath,
} from "@/lib/hero-scene";
import { isMotionStopped } from "@/lib/motion";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progress of `value` through the window [from, to], eased in and out. */
const span = (value: number, from: number, to: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/*
 * Scroll chapters of the pinned scene, as shares of the whole track:
 * threads straighten, the symbol closes, the symbol opens, the order runs.
 */
const chapter = {
  threads: [0.02, 0.4],
  symbolHold: 0.5,
  open: [0.5, 0.72],
  order: [0.74, 0.97],
} as const;

export function HeroMotion() {
  useEffect(() => {
    const scene = document.getElementById("heroScene");
    const svg = document.querySelector<SVGSVGElement>("#threads");
    const slot = document.getElementById("threadSlot");
    const product = document.getElementById("heroProduct");
    const order = document.getElementById("orderWindow");
    const stage = scene?.querySelector<HTMLElement>(".heroStage");
    const copy = scene?.querySelector<HTMLElement>(".heroCopy");
    const group = svg?.querySelector<SVGGElement>("[data-thread-mark]");
    const wipe = svg?.querySelector<SVGCircleElement>("[data-thread-wipe]");
    const route = order?.querySelector<SVGPathElement>("[data-order-route]");
    const marker = order?.querySelector<SVGGElement>("[data-order-marker]");
    const status = order?.querySelector<HTMLElement>("[data-order-status]");
    if (
      !scene ||
      !svg ||
      !slot ||
      !product ||
      !order ||
      !stage ||
      !copy ||
      !group ||
      !wipe ||
      !route ||
      !marker ||
      !status
    )
      return;

    const threads = Array.from(svg.querySelectorAll<SVGPathElement>(".thread"));
    const labels = Array.from(
      svg.querySelectorAll<SVGTextElement>(".threadLabel"),
    );
    const nodes = Array.from(svg.querySelectorAll<SVGGElement>(".threadNode"));
    const channels = Array.from(
      svg.querySelectorAll<SVGLineElement>(".threadChannel"),
    );
    const records = Array.from(
      order.querySelectorAll<HTMLElement>("[data-order-at]"),
    );
    const visits = Array.from(
      order.querySelectorAll<SVGGElement>("[data-order-stop]"),
    );

    const pinnable = window.matchMedia(
      "(min-width: 1180px) and (min-height: 640px), (min-width: 1024px) and (min-height: 740px)",
    );
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };

    type Mode = "pinned" | "flow" | "static";
    let mode: Mode = "static";
    let box = { x: 0, y: 0, scale: 1, width: 1, height: 1 };
    let intro = 0;
    let introStart = 0;
    let visible = true;
    let frame = 0;

    function measure() {
      const stopped = isMotionStopped();
      mode = stopped ? "static" : pinnable.matches ? "pinned" : "flow";
      scene!.dataset.mode = mode;
      const outer = stage!.getBoundingClientRect();
      const inner = slot!.getBoundingClientRect();
      box = {
        x: inner.left - outer.left,
        y: inner.top - outer.top,
        scale: inner.width / mark.width,
        width: outer.width,
        height: outer.height,
      };
      svg!.setAttribute(
        "viewBox",
        mode === "pinned"
          ? `0 0 ${box.width} ${box.height}`
          : `0 0 ${mark.width} ${mark.height}`,
      );
    }

    /** `p`: 0 loose, 1 finished symbol. `fade`: hides the labels. */
    function drawThreads(p: number, now: number, fade: number) {
      const unit = 1 / box.scale;
      const thick = span(p, 0.5, 0.82);
      // Loops unwind as soft curves instead of collapsing into corners.
      const ease = 16 * Math.sin(Math.PI * span(p, 0, 0.8));
      threads.forEach((thread, index) => {
        const from = looseThreads[index];
        const to = straightThreads[index];
        const last = from.length - 1;
        const points = from.map((point, step) => {
          // The labelled end is pulled straight first; the rest follows.
          const t = span(
            p,
            index * 0.02 + (step / last) * 0.24,
            0.58 + (step / last) * 0.16,
          );
          const sway = (1 - t) * 0.9;
          return {
            x:
              lerp(point.x, to[step].x, t) +
              Math.sin(now / 1900 + step * 0.7 + index * 2) * sway,
            y:
              lerp(point.y, to[step].y, t) +
              Math.cos(now / 2300 + step * 0.6 + index) * sway,
          };
        });
        thread.setAttribute("d", threadPath(relax(points, ease)));
        thread.setAttribute(
          "stroke-width",
          String(lerp(1.9 * unit, mark.bar, thick)),
        );
        thread.style.strokeDasharray = intro < 1 ? "1 1" : "none";
        thread.style.strokeDashoffset = String(
          1 - span(intro, index * 0.07, 0.72 + index * 0.07),
        );

        const label = labels[index];
        const size = Math.max(13, Math.min(17, box.scale * 4.4));
        // Ink above the thread, then white inside the bar, never halfway.
        const inside = thick > 0.5;
        const shown = inside
          ? span(p, 0.74, 0.87)
          : 1 - span(thick, 0.02, 0.22);
        const x = points[0].x + (inside ? 0.6 : -1);
        const y = points[0].y + (inside ? size * 0.35 : -11) * unit;
        // Real pixel sizes keep the typeface's own tracking.
        label.setAttribute("font-size", String(size));
        label.setAttribute("transform", `translate(${x} ${y}) scale(${unit})`);
        label.dataset.inside = String(inside);
        label.style.opacity = String(
          shown * span(intro, index * 0.07, 0.3 + index * 0.07) * (1 - fade),
        );
      });
      // The body fills from the head of the middle thread, not as a straight wipe.
      wipe!.setAttribute("r", String(112 * span(p, 0.7, 0.93)));
      nodes.forEach((node, index) => {
        const { x, y } = mark.nodes[index];
        const pop = span(p, 0.84 + index * 0.02, 0.94 + index * 0.02);
        node.setAttribute("transform", `translate(${x} ${y}) scale(${pop})`);
      });
    }

    function drawOrder(progress: number) {
      const travelled = clamp(progress);
      const { x, y } = pointOnRoute(travelled);
      marker!.setAttribute("transform", `translate(${x} ${y})`);
      route!.style.strokeDasharray = "1 1";
      route!.style.strokeDashoffset = String(1 - travelled);
      const reached = (at: string | undefined) =>
        String(travelled >= Number(at) - 0.004);
      visits.forEach((stop) => {
        stop.dataset.done = reached(stop.dataset.orderStop);
      });
      records.forEach((record) => {
        record.dataset.done = reached(record.dataset.orderAt);
      });
      status!.dataset.done = reached("1");
    }

    /** Solid outline of the symbol's right side, in stage pixels. */
    function outline(scale: number) {
      const x = (value: number) =>
        (box.width / 2 + (value - mark.focus.x) * scale).toFixed(1);
      const y = (value: number) =>
        (box.height / 2 + (value - mark.focus.y) * scale).toFixed(1);
      return `path("M${x(41)} ${y(0)}H${x(87)}C${x(107)} ${y(0)} ${x(133)} ${y(20.5)} ${x(133)} ${y(56.5)}C${x(133)} ${y(92.5)} ${x(107)} ${y(113)} ${x(87)} ${y(113)}H${x(41)}Z")`;
    }

    function drawPinned(now: number) {
      const track = scene!.getBoundingClientRect();
      const p = clamp(
        -track.top / Math.max(1, track.height - window.innerHeight),
      );
      const open = clamp(
        (p - chapter.open[0]) / (chapter.open[1] - chapter.open[0]),
      );
      drawThreads(
        clamp(
          (p - chapter.threads[0]) / (chapter.threads[1] - chapter.threads[0]),
        ),
        now,
        span(p, 0.35, 0.39),
      );

      // Travel into the symbol until its solid shape covers the whole stage.
      const cover = Math.hypot(box.width, box.height) / 2 / 44;
      const scale =
        box.scale * (cover / box.scale) ** (open * open * (3 - 2 * open));
      const move = span(open, 0, 0.55);
      const startX = box.x + mark.focus.x * box.scale;
      const startY = box.y + mark.focus.y * box.scale;
      const centerX = lerp(startX, box.width / 2, move);
      const centerY = lerp(startY, box.height / 2, move);
      group!.setAttribute(
        "transform",
        `translate(${centerX - mark.focus.x * scale} ${centerY - mark.focus.y * scale}) scale(${scale})`,
      );
      const seal = 1 - span(open, 0.05, 0.4);
      channels.forEach((line) =>
        line.setAttribute("stroke-width", String(mark.channel * seal)),
      );
      if (open > 0)
        nodes.forEach((node, index) => {
          const { x, y } = mark.nodes[index];
          node.setAttribute("transform", `translate(${x} ${y}) scale(${seal})`);
        });

      const leaving = span(
        p,
        chapter.symbolHold - 0.06,
        chapter.symbolHold + 0.05,
      );
      copy!.style.opacity = String(1 - leaving);
      copy!.style.transform = `translate3d(0, ${-leaving * 40}px, 0)`;
      copy!.style.visibility = leaving === 1 ? "hidden" : "visible";

      const reveal = span(open, 0.42, 1);
      product!.style.visibility = reveal > 0 ? "visible" : "hidden";
      product!.style.clipPath = reveal < 1 ? outline(cover * reveal) : "none";
      order!.style.transform =
        reveal < 1 ? `scale(${lerp(1.14, 1, reveal)})` : "none";
      svg!.style.visibility = reveal < 1 ? "visible" : "hidden";
      drawOrder((p - chapter.order[0]) / (chapter.order[1] - chapter.order[0]));
      return p;
    }

    function drawFlow(now: number) {
      const height = window.innerHeight;
      const rect = slot!.getBoundingClientRect();
      const start = height * 0.82;
      const finish = (height - rect.height) / 2;
      const p = clamp((start - rect.top) / Math.max(1, start - finish));
      drawThreads(p, now, span(p, 0.86, 0.94));
      const window_ = order!.getBoundingClientRect();
      drawOrder((height * 0.6 - window_.top) / (height * 0.5));
      return p;
    }

    function clearInline() {
      [copy!, product!, order!, svg!].forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("transform");
        element.style.removeProperty("visibility");
        element.style.removeProperty("clip-path");
      });
      group!.removeAttribute("transform");
      channels.forEach((line) =>
        line.setAttribute("stroke-width", String(mark.channel)),
      );
    }

    function draw(now: number) {
      frame = 0;
      if (mode === "static") return;
      if (intro < 1) {
        introStart ||= now;
        intro = clamp((now - introStart) / 1700);
      }
      const p = mode === "pinned" ? drawPinned(now) : drawFlow(now);
      // Loose threads sway; a finished symbol rests and waits for scroll.
      const loose = p < (mode === "pinned" ? chapter.threads[1] : 1);
      if (visible && (intro < 1 || loose)) schedule();
    }
    function schedule() {
      if (!frame && mode !== "static") frame = requestAnimationFrame(draw);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      clearInline();
      measure();
      if (mode === "static") {
        intro = 1;
        drawThreads(1, 0, 1);
        drawOrder(1);
      } else draw(performance.now());
    }

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    inView.observe(scene);
    let width = window.innerWidth;
    let height = window.innerHeight;
    window.addEventListener("scroll", schedule, options);
    window.addEventListener(
      "resize",
      () => {
        // Mobile browser bars change only the height; the flow layout ignores it.
        if (mode === "flow" && width === window.innerWidth && !pinnable.matches)
          return;
        if (width === window.innerWidth && height === window.innerHeight)
          return;
        width = window.innerWidth;
        height = window.innerHeight;
        sync();
      },
      options,
    );
    document.addEventListener("darasoft:motion", sync, options);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.addEventListener("change", sync, options);
    document.fonts?.ready.then(() => {
      if (!controller.signal.aborted) sync();
    });
    sync();

    return () => {
      controller.abort();
      inView.disconnect();
      cancelAnimationFrame(frame);
      clearInline();
      delete scene.dataset.mode;
    };
  }, []);
  return null;
}
