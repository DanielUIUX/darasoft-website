"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function RouteScrollReset() {
  const pathname = usePathname();
  const shown = useRef(pathname);

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";

    return () => {
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    // The first page is left alone: on a slow phone the visitor may already
    // be scrolling by the time this code runs.
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (window.location.hash) return;

    const reset = () => {
      document.dispatchEvent(new Event("darasoft:route"));
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    reset();
    const firstFrame = requestAnimationFrame(() => {
      reset();
      requestAnimationFrame(reset);
    });

    return () => {
      cancelAnimationFrame(firstFrame);
    };
  }, [pathname]);

  return null;
}
