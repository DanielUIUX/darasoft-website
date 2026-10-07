"use client";

import { useEffect } from "react";
import { isMotionReduced, isMotionStopped } from "@/lib/motion";

/** Progressive enhancement: content and CSS rails work before hydration. */
export function HomepageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const stage = document.getElementById("productStage");
    const partner = document.querySelector<HTMLElement>(".partnerSignal");
    const process = document.querySelector<HTMLElement>(".processLine");
    const cases = Array.from(document.querySelectorAll<HTMLElement>(".case"));
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".heroCopy>*,.productStage,.siteHeader .logoLink,.desktopNav>a,.headerActions,.positioningLine,.serviceItem,.case,.step,.aboutItem,.servicesHead>*,.workHeader>*,.processHead>*,.partnerCard,.contactIntro,.formShell,.footerTop>*,.servicesFooter,[data-reveal]",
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
    function updateScroll() {
      scrollFrame = 0;
      header?.classList.toggle("scrolled", window.scrollY > 34);
      const height = window.innerHeight;
      const maximum = Math.max(1, root.scrollHeight - height);
      if (progress)
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / maximum))})`;
      if (isMotionStopped()) return;
      cases.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const y = Math.max(
          -18,
          Math.min(
            18,
            (-(rect.top + rect.height / 2 - height / 2) / height) * 30,
          ),
        );
        card.style.setProperty("--case-y", `${y}px`);
      });
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const y = Math.max(
          -12,
          Math.min(
            12,
            (-(rect.top + rect.height / 2 - height / 2) / height) * 34,
          ),
        );
        stage.style.setProperty("--layer-scroll", `${y}px`);
      }
      if (process) {
        const rect = process.getBoundingClientRect();
        process.style.setProperty(
          "--process-progress",
          `${Math.max(0, Math.min(1, (height - rect.top) / (height + rect.height * 0.25))) * 100}%`,
        );
      }
    }
    function scheduleScroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
    }
    function syncMotion() {
      const active = !isMotionStopped();
      root.classList.toggle("js", !isMotionReduced());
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
      if (!active) {
        stage?.style.removeProperty("--layer-x");
        stage?.style.removeProperty("--layer-y");
        cases.forEach((card) => card.style.removeProperty("--case-y"));
        stage?.style.removeProperty("--layer-scroll");
      }
      updateScroll();
    }
    stage?.addEventListener(
      "pointermove",
      (event) => {
        if (isMotionStopped() || !finePointer.matches) return;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty("--layer-x", String(x * 8) + "px");
        stage.style.setProperty("--layer-y", String(y * 6) + "px");
      },
      options,
    );
    stage?.addEventListener(
      "pointerleave",
      () => {
        stage?.style.removeProperty("--layer-x");
        stage?.style.removeProperty("--layer-y");
      },
      options,
    );
    partner?.addEventListener(
      "pointermove",
      (event) => {
        if (isMotionStopped() || !finePointer.matches) return;
        const rect = partner.getBoundingClientRect();
        partner.style.setProperty(
          "--spot-x",
          `${((event.clientX - rect.left) / rect.width) * 100}%`,
        );
        partner.style.setProperty(
          "--spot-y",
          `${((event.clientY - rect.top) / rect.height) * 100}%`,
        );
      },
      options,
    );
    window.addEventListener("scroll", scheduleScroll, options);
    window.addEventListener("resize", scheduleScroll, options);
    document.addEventListener("visibilitychange", syncMotion, {
      signal: controller.signal,
    });
    document.addEventListener("darasoft:motion", syncMotion, {
      signal: controller.signal,
    });
    reduced.addEventListener("change", syncMotion);
    syncMotion();
    return () => {
      controller.abort();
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
