"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Every page opens at its top. The position is set before the new page is
 * painted, and "instant" ignores the CSS smooth scrolling, which is only meant
 * for links inside a page. Render it after the page, so it has the last word.
 */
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

  useLayoutEffect(() => {
    // The first page is left alone: on a slow phone the visitor may already
    // be scrolling by the time this code runs.
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (window.location.hash) return;

    document.dispatchEvent(new Event("darasoft:route"));
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
