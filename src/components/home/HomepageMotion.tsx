"use client";

import { useEffect } from "react";
import { isMotionStopped } from "@/lib/motion";

/** Progressive enhancement: content and CSS rails work before hydration. */
export function HomepageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const process = document.querySelector<HTMLElement>(".processLine");
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".heroCopy>*,.siteHeader .logoLink,.desktopNav>a,.headerActions,.positioningLine,.serviceItem,.step,.aboutItem,.servicesHead>*,.workHeader>*,.processHead>*,.contactIntro,.formShell,.footerTop>*,.servicesFooter,[data-reveal]",
      ),
    );
    // Animate a group or its children, never both nested together.
    const targetSet = new Set(targets);
    const revealTargets = targets.filter((element) => {
      for (
        let parent = element.parentElement;
        parent;
        parent = parent.parentElement
      ) {
        if (targetSet.has(parent)) return false;
      }
      return true;
    });
    revealTargets.forEach((element) => {
      element.classList.add("motionReveal");
      const index = Array.from(element.parentElement?.children ?? []).indexOf(
        element,
      );
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 4) * 65}ms`,
      );
    });
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("is-in", "visible");
            reveal.unobserve(target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    let entranceFrame = 0;
    let motionActive: boolean | undefined;

    let scrollFrame = 0;
    // Page geometry, read only when the page changes size, never on scroll.
    let height = 1;
    let maximum = 1;
    let processTop = 0;
    let processLength = 1;
    function measure() {
      height = window.innerHeight;
      maximum = Math.max(1, root.scrollHeight - height);
      if (process) {
        const rect = process.getBoundingClientRect();
        processTop = rect.top + window.scrollY;
        processLength = height + rect.height * 0.25;
      }
      scheduleScroll();
    }
    function updateScroll() {
      scrollFrame = 0;
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 34);
      if (progress)
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maximum))})`;
      if (process && !isMotionStopped()) {
        const done = Math.max(
          0,
          Math.min(1, (height - processTop + y) / processLength),
        ).toFixed(3);
        if (done !== process.style.getPropertyValue("--process-progress"))
          process.style.setProperty("--process-progress", done);
      }
    }
    function scheduleScroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
    }
    function syncMotion() {
      const active = !isMotionStopped();
      root.classList.toggle("js", active);
      root.classList.add("page-ready");
      root.classList.toggle("motion-ready", active);
      if (active !== motionActive) {
        reveal.disconnect();
        cancelAnimationFrame(entranceFrame);
        if (active) {
          // Re-arm offscreen elements after opting in, without hiding visible content.
          revealTargets.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const keepVisible =
              motionActive === false &&
              rect.bottom > 0 &&
              rect.top < innerHeight;
            element.classList.toggle("is-in", keepVisible);
            element.classList.toggle("visible", keepVisible);
          });
          entranceFrame = requestAnimationFrame(() => {
            entranceFrame = requestAnimationFrame(() =>
              revealTargets.forEach((element) => reveal.observe(element)),
            );
          });
        }
        motionActive = active;
      }
      updateScroll();
    }
    window.addEventListener("scroll", scheduleScroll, options);
    window.addEventListener("resize", measure, options);
    const resized = new ResizeObserver(measure);
    resized.observe(document.body);
    document.addEventListener("visibilitychange", syncMotion, {
      signal: controller.signal,
    });
    reduced.addEventListener("change", syncMotion);
    measure();
    syncMotion();
    return () => {
      controller.abort();
      resized.disconnect();
      reduced.removeEventListener("change", syncMotion);
      cancelAnimationFrame(scrollFrame);
      reveal.disconnect();
      root.classList.remove("js", "page-ready", "motion-ready");
      cancelAnimationFrame(entranceFrame);
      revealTargets.forEach((element) => {
        element.classList.remove("motionReveal", "is-in", "visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);
  return null;
}
