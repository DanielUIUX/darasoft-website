"use client";

import { useEffect } from "react";
import {
  looseThreads,
  mark,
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
 * threads straighten, the symbol holds, then opens onto the product, which
 * stays in view for the rest of the track.
 */
const chapter = {
  threads: [0.02, 0.5],
  symbolHold: 0.6,
  open: [0.6, 0.86],
} as const;

/*
 * Phones and small screens: the scene starts once the sticky track is this
 * far up the screen (in viewport heights) and ends with the track.
 */
const flowStart = 0.35;

export function HeroMotion() {
  useEffect(() => {
    const scene = document.getElementById("heroScene");
    const svg = document.querySelector<SVGSVGElement>("#threads");
    const slot = document.getElementById("threadSlot");
    const product = document.getElementById("heroProduct");
    const shot = document.getElementById("heroShot");
    const track = scene?.querySelector<HTMLElement>(".threadTrack");
    const sticky = scene?.querySelector<HTMLElement>(".threadSticky");
    const stage = scene?.querySelector<HTMLElement>(".heroStage");
    const copy = scene?.querySelector<HTMLElement>(".heroCopy");
    const group = svg?.querySelector<SVGGElement>("[data-thread-mark]");
    const wipe = svg?.querySelector<SVGCircleElement>("[data-thread-wipe]");
    if (
      !scene ||
      !svg ||
      !slot ||
      !product ||
      !shot ||
      !track ||
      !sticky ||
      !stage ||
      !copy ||
      !group ||
      !wipe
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
      // Desktop: the whole stage is pinned. Phones: only the sticky box is.
      const frameBox = mode === "pinned" ? stage! : sticky!;
      const outer = frameBox.getBoundingClientRect();
      const inner = slot!.getBoundingClientRect();
      box = {
        x: inner.left - outer.left,
        y: inner.top - outer.top,
        // A slot measured mid-layout can be 0 wide; never divide by zero.
        scale: inner.width / mark.width || 1,
        width: outer.width,
        height: outer.height,
      };
      svg!.setAttribute(
        "viewBox",
        mode === "static"
          ? `0 0 ${mark.width} ${mark.height}`
          : `0 0 ${box.width} ${box.height}`,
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

    /** Solid outline of the symbol's right side, in product pixels. */
    function outline(scale: number) {
      // The product is centred on the stage, so their centres coincide.
      const width = product!.clientWidth || box.width;
      const height = product!.clientHeight || box.height;
      const x = (value: number) =>
        (width / 2 + (value - mark.focus.x) * scale).toFixed(1);
      const y = (value: number) =>
        (height / 2 + (value - mark.focus.y) * scale).toFixed(1);
      return `path("M${x(41)} ${y(0)}H${x(87)}C${x(107)} ${y(0)} ${x(133)} ${y(20.5)} ${x(133)} ${y(56.5)}C${x(133)} ${y(92.5)} ${x(107)} ${y(113)} ${x(87)} ${y(113)}H${x(41)}Z")`;
    }

    /** Progress through the scene: 0 at its start, 1 when it lets go. */
    function progress() {
      const height = window.innerHeight;
      if (mode === "pinned") {
        const rect = scene!.getBoundingClientRect();
        return clamp(-rect.top / Math.max(1, rect.height - height));
      }
      const rect = track!.getBoundingClientRect();
      return clamp(
        (height * flowStart - rect.top) /
          Math.max(1, rect.height - height + height * flowStart),
      );
    }

    function drawScene(now: number) {
      const p = progress();
      const open = clamp(
        (p - chapter.open[0]) / (chapter.open[1] - chapter.open[0]),
      );
      drawThreads(
        clamp(
          (p - chapter.threads[0]) / (chapter.threads[1] - chapter.threads[0]),
        ),
        now,
        span(p, 0.45, 0.49),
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
      // On phones the copy has already scrolled away above the scene.
      if (mode === "pinned") {
        copy!.style.opacity = String(1 - leaving);
        copy!.style.transform = `translate3d(0, ${-leaving * 40}px, 0)`;
        copy!.style.visibility = leaving === 1 ? "hidden" : "visible";
      }

      const reveal = span(open, 0.42, 1);
      product!.style.visibility = reveal > 0 ? "visible" : "hidden";
      product!.style.clipPath = reveal < 1 ? outline(cover * reveal) : "none";
      shot!.style.transform =
        reveal < 1 ? `scale(${lerp(1.14, 1, reveal)})` : "none";
      svg!.style.visibility = reveal < 1 ? "visible" : "hidden";
      return p;
    }

    function clearInline() {
      [copy!, product!, shot!, svg!].forEach((element) => {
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
      const p = drawScene(now);
      // Loose threads sway; a finished symbol rests and waits for scroll.
      const loose = p < chapter.threads[1];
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
      } else draw(performance.now());
    }

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Leaving draws once more, so a fast scroll never freezes it half way.
      schedule();
    });
    inView.observe(scene);
    let width = window.innerWidth;
    let height = window.innerHeight;
    window.addEventListener(
      "scroll",
      () => {
        if (visible) schedule();
      },
      options,
    );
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
