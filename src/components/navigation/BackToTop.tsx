"use client";

import { useEffect, useState } from "react";
import { useTranslator } from "@/components/i18n/LocaleProvider";
import { isMotionStopped } from "@/lib/motion";
import "./back-to-top.css";

/** Round button in the bottom right corner, shown after the first screen. */
export function BackToTop() {
  const t = useTranslator();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // React skips the render while the answer stays the same.
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function goUp() {
    // DesktopScroll takes over when smooth scrolling is on.
    const handled = !document.dispatchEvent(
      new Event("darasoft:top", { cancelable: true }),
    );
    if (!handled)
      window.scrollTo({
        top: 0,
        behavior: isMotionStopped() ? "auto" : "smooth",
      });
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      className={`backToTop${visible ? " isVisible" : ""}`}
      aria-label={t("Back to top")}
      title={t("Back to top")}
      onClick={goUp}
    >
      <span aria-hidden="true">{"\u2191"}</span>
    </button>
  );
}
