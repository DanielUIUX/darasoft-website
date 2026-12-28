"use client";

import { useEffect } from "react";
import { isMotionStopped } from "@/lib/motion";

/** Scroll-driven animation timeline; newer than the DOM types this project uses. */
type ViewTimelineClass = new (options: {
  subject: Element;
  axis?: "block" | "inline";
  inset?: string;
}) => AnimationTimeline;

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/**
 * The window (or phone) stays in place while the site inside it scrolls from
 * top to footer. Where the browser can tie an animation to scrolling, it runs
 * off the main thread and follows the finger exactly; elsewhere the position is
 * set once per frame.
 */
export function CaseScrollMotion() {
  useEffect(() => {
    const found = document.getElementById("caseScroll");
    if (!found) return;
    const track: HTMLElement = found;
    const frames = Array.from(
      track.querySelectorAll<HTMLElement>("[data-case-frame]"),
    );

    const wide = window.matchMedia("(min-width: 900px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };

    let strip: HTMLElement | null = null;
    let thumb: HTMLElement | null = null;
    let tiles: HTMLImageElement[] = [];
    let pinned = false;
    let native = false;
    let travel = 0;
    let run = 0;
    let stickyTop = 0;
    let viewHeight = 0;
    let thumbRoom = 0;
    let frameId = 0;
    let animations: Animation[] = [];

    function clear() {
      animations.forEach((animation) => animation.cancel());
      animations = [];
      native = false;
      frames.forEach((frame) => {
        frame
          .querySelector<HTMLElement>(".caseScrollStrip")
          ?.style.removeProperty("transform");
        frame
          .querySelector<HTMLElement>(".caseScrollThumb")
          ?.style.removeProperty("transform");
      });
      track.style.removeProperty("--case-run");
    }

    /** Downloads the tiles down to `depth` pixels of the page. */
    function load(depth: number) {
      let top = 0;
      for (const tile of tiles) {
        if (top < depth && tile.loading !== "eager") tile.loading = "eager";
        top += tile.clientHeight;
      }
    }

    function measure() {
      clear();
      // A wide window needs room for the browser window, a narrow one for the phone.
      const fits = innerHeight >= (wide.matches ? 600 : 520);
      pinned = fits && !isMotionStopped();
      // The mode changes the frame's size, so set it before reading layout.
      track.dataset.mode = pinned ? "pinned" : "static";
      const frame = frames.find((item) => item.offsetParent !== null);
      const view = frame?.querySelector<HTMLElement>(".caseScrollView");
      strip = frame?.querySelector<HTMLElement>(".caseScrollStrip") ?? null;
      thumb = frame?.querySelector<HTMLElement>(".caseScrollThumb") ?? null;
      if (!pinned || !frame || !view || !strip || !thumb) {
        pinned = false;
        return;
      }
      tiles = Array.from(strip.querySelectorAll("img"));
      viewHeight = view.clientHeight;
      travel = Math.max(0, strip.scrollHeight - viewHeight);
      // The page moves faster than the visitor scrolls, within limits.
      run = clamp(
        travel * 0.5,
        innerHeight * 0.8,
        innerHeight * (wide.matches ? 3 : 4),
      );
      track.style.setProperty("--case-run", `${Math.round(run)}px`);
      stickyTop = parseFloat(getComputedStyle(frame).top) || 0;
      const share = viewHeight / (viewHeight + travel);
      thumb.style.height = `${share * 100}%`;
      thumbRoom = viewHeight * (1 - share);

      // The stretch from "the track's top reaches the frame's resting place" to
      // "the frame is released", measured from the top edge only, so a phone's
      // collapsing address bar does not change it.
      const ViewTimeline = (
        window as unknown as { ViewTimeline?: ViewTimelineClass }
      ).ViewTimeline;
      if (ViewTimeline) {
        try {
          const timeline = new ViewTimeline({
            subject: track,
            axis: "block",
            inset: `${stickyTop}px 0px`,
          });
          const timing = {
            timeline,
            fill: "both",
            easing: "linear",
            rangeStart: "exit-crossing 0%",
            rangeEnd: `exit-crossing ${((run / track.offsetHeight) * 100).toFixed(3)}%`,
          } as KeyframeAnimationOptions;
          animations = [
            strip.animate(
              {
                transform: [
                  "translate3d(0, 0, 0)",
                  `translate3d(0, ${-travel}px, 0)`,
                ],
              },
              timing,
            ),
            thumb.animate(
              {
                transform: [
                  "translate3d(0, 0, 0)",
                  `translate3d(0, ${thumbRoom}px, 0)`,
                ],
              },
              timing,
            ),
          ];
          native = true;
        } catch {
          clear();
          track.style.setProperty("--case-run", `${Math.round(run)}px`);
        }
      }
    }

    function draw() {
      frameId = 0;
      if (!pinned || !strip || !thumb) return;
      const top = track.getBoundingClientRect().top;
      const progress = clamp((stickyTop - top) / Math.max(1, run));
      // The start of the page is ready early; the rest follows once it moves.
      if (top < innerHeight * 2) load(progress > 0 ? Infinity : viewHeight * 3);
      if (native) return;
      strip.style.transform = `translate3d(0, ${(-travel * progress).toFixed(1)}px, 0)`;
      thumb.style.transform = `translate3d(0, ${(thumbRoom * progress).toFixed(1)}px, 0)`;
    }
    function schedule() {
      if (!frameId) frameId = requestAnimationFrame(draw);
    }
    function sync() {
      measure();
      draw();
    }

    let width = innerWidth;
    let height = innerHeight;
    window.addEventListener("scroll", schedule, options);
    window.addEventListener(
      "resize",
      () => {
        // A phone's address bar changes only the height, and the phone frame is
        // sized to stay clear of it.
        if (width === innerWidth && (!wide.matches || height === innerHeight))
          return;
        width = innerWidth;
        height = innerHeight;
        sync();
      },
      options,
    );
    reduced.addEventListener("change", sync, options);
    sync();

    return () => {
      controller.abort();
      cancelAnimationFrame(frameId);
      clear();
      delete track.dataset.mode;
    };
  }, []);
  return null;
}
