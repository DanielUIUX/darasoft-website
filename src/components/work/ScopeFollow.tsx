"use client";

import { useEffect } from "react";

/**
 * Shows the phone screen that belongs to one row at a time: rows take turns as
 * the section scrolls past, and the row under the mouse wins.
 */
export function ScopeFollow() {
  useEffect(() => {
    const rows = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scope-row]"),
    );
    const screens = Array.from(
      document.querySelectorAll<HTMLElement>(".scopeScreen"),
    );
    const list = rows[0]?.parentElement;
    const grid = screens[0]?.closest<HTMLElement>(".caseScopeGrid");
    if (!list || !grid || rows.length !== screens.length) return;

    const wide = window.matchMedia("(min-width: 861px)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    let active = 0;
    let pointed = false;
    let frame = 0;

    function show(index: number) {
      rows.forEach((row, i) => row.classList.toggle("is-current", i === index));
      if (index === active) return;
      screens.forEach((screen, i) => {
        // The outgoing screen stays underneath while the new one fades in.
        screen.classList.toggle("was-active", i === active);
        screen.classList.toggle("is-active", i === index);
      });
      active = index;
    }

    function pick() {
      frame = 0;
      list!.toggleAttribute("data-follow", wide.matches);
      if (!wide.matches || pointed) return;
      // The list is shorter than the phone, so rows are not timed by their own
      // position: the stretch in which the phone is well on screen is shared
      // equally between them.
      const start = window.innerHeight * 0.55;
      const end = 110;
      // Where the phone starts: the grid's top edge, inside its padding.
      const top =
        grid!.getBoundingClientRect().top +
        parseFloat(getComputedStyle(grid!).paddingTop);
      const progress = (start - top) / (start - end);
      show(
        Math.min(
          rows.length - 1,
          Math.max(0, Math.floor(progress * rows.length)),
        ),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(pick);
    }

    rows.forEach((row, index) => {
      row.addEventListener(
        "pointerenter",
        (event) => {
          if (event.pointerType !== "mouse" || !wide.matches) return;
          pointed = true;
          show(index);
        },
        options,
      );
    });
    list.addEventListener(
      "pointerleave",
      () => {
        pointed = false;
        schedule();
      },
      options,
    );
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    pick();

    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      list.removeAttribute("data-follow");
      rows.forEach((row) => row.classList.remove("is-current"));
      screens.forEach((screen, i) => {
        screen.classList.remove("was-active");
        screen.classList.toggle("is-active", i === 0);
      });
    };
  }, []);
  return null;
}
