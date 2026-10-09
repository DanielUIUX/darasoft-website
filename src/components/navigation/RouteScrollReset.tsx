"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";

    return () => {
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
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
