"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { isMotionStopped } from "@/lib/motion";

export function DesktopScroll() {
  useEffect(() => {
    const desktop = matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | undefined;
    let generation = 0;
    let disposed = false;

    async function configure() {
      const current = ++generation;
      instance?.stop();
      instance?.destroy();
      instance = undefined;
      if (
        disposed ||
        !desktop.matches ||
        isMotionStopped() ||
        document.body.dataset.menuOpen === "true"
      )
        return;
      const { default: Lenis } = await import("lenis");
      if (disposed || current !== generation) return;
      instance = new Lenis({
        autoRaf: true,
        lerp: 0.18,
        smoothWheel: true,
        syncTouch: false,
        // The shared gate above honors the OS unless the visitor explicitly opts in.
        respectReducedMotion: false,
        orientation: "vertical",
        gestureOrientation: "vertical",
        anchors: { offset: -100 },
        stopInertiaOnNavigate: true,
        prevent: (element) =>
          !!element.closest("[data-lenis-prevent], textarea, select"),
      });
    }

    // Recreate after closing the menu; while open, its own scroller stays native.
    const onChange = () => {
      void configure();
    };
    desktop.addEventListener("change", onChange);
    reduced.addEventListener("change", onChange);
    document.addEventListener("darasoft:menu", onChange);
    document.addEventListener("darasoft:motion", onChange);
    void configure();
    return () => {
      disposed = true;
      generation++;
      instance?.stop();
      instance?.destroy();
      desktop.removeEventListener("change", onChange);
      reduced.removeEventListener("change", onChange);
      document.removeEventListener("darasoft:menu", onChange);
      document.removeEventListener("darasoft:motion", onChange);
    };
  }, []);
  return null;
}
