"use client";

import { useEffect } from "react";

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
    const stage = document.getElementById("signalStage");
    const core = stage?.querySelector<HTMLElement>(".signalCore");
    const partner = document.querySelector<HTMLElement>(".partnerSignal");
    const process = document.querySelector<HTMLElement>(".processLine");
    const cases = Array.from(document.querySelectorAll<HTMLElement>(".case"));
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".positioningLine,.serviceItem,.case,.step,.aboutItem,.servicesHead>*,.workHeader>*,.processHead>*,.partnerCard,.contactIntro,.formShell,.footerTop>*,.servicesFooter,[data-reveal]",
      ),
    );
    targets.forEach((element) => {
      element.classList.add("motionReveal");
      const index = Array.from(element.parentElement?.children ?? []).indexOf(
        element,
      );
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 5) * 70}ms`,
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
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    targets.forEach((element) => reveal.observe(element));

    let scrollFrame = 0;
    function updateScroll() {
      scrollFrame = 0;
      header?.classList.toggle("scrolled", window.scrollY > 34);
      const height = window.innerHeight;
      const maximum = Math.max(1, root.scrollHeight - height);
      if (progress)
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / maximum))})`;
      if (reduced.matches || root.dataset.motionPaused === "true") return;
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
          -24,
          Math.min(
            24,
            (-(rect.top + rect.height / 2 - height / 2) / height) * 34,
          ),
        );
        stage.style.setProperty("--halo-y", `${y}px`);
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
      root.classList.toggle("js", !reduced.matches);
      root.classList.add("page-ready");
      if (reduced.matches) {
        if (core) core.style.transform = "";
        cases.forEach((card) => card.style.removeProperty("--case-y"));
        stage?.style.removeProperty("--halo-y");
      }
      updateScroll();
    }
    stage?.addEventListener(
      "pointermove",
      (event) => {
        if (
          !core ||
          reduced.matches ||
          root.dataset.motionPaused === "true" ||
          !finePointer.matches
        )
          return;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        core.style.transform = `perspective(1100px) rotateY(${x * 2.2}deg) rotateX(${-y * 1.9}deg) translate3d(${x * 3}px,${y * 3}px,0)`;
      },
      options,
    );
    stage?.addEventListener(
      "pointerleave",
      () => {
        if (core) core.style.transform = "";
      },
      options,
    );
    partner?.addEventListener(
      "pointermove",
      (event) => {
        if (
          reduced.matches ||
          root.dataset.motionPaused === "true" ||
          !finePointer.matches
        )
          return;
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
      root.classList.remove("js", "page-ready");
      targets.forEach((element) => {
        element.classList.remove("motionReveal", "is-in", "visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);
  return null;
}
