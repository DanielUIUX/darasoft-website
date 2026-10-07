"use client";
import { useTranslator } from "@/components/i18n/LocaleProvider";

import { useEffect, useSyncExternalStore } from "react";
import {
  isMotionReduced,
  isMotionStopped,
  subscribeMotion,
} from "@/lib/motion";
export function MotionControl() {
  const t = useTranslator();
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("darasoft-motion");
      if (saved !== "enabled" && saved !== "paused") return;
      const root = document.documentElement;
      root.dataset.motionEnabled = String(saved === "enabled");
      root.dataset.motionPaused = String(saved === "paused");
      document.dispatchEvent(new Event("darasoft:motion"));
    } catch {
      // The control still works when browser storage is unavailable.
    }
  }, []);
  const stopped = useSyncExternalStore(
    subscribeMotion,
    isMotionStopped,
    () => true,
  );
  const reduced = useSyncExternalStore(
    subscribeMotion,
    isMotionReduced,
    () => true,
  );
  function toggleMotion() {
    const root = document.documentElement;
    if (stopped) {
      root.dataset.motionEnabled = "true";
      root.dataset.motionPaused = "false";
    } else {
      delete root.dataset.motionEnabled;
      root.dataset.motionPaused = "true";
    }
    try {
      sessionStorage.setItem("darasoft-motion", stopped ? "enabled" : "paused");
    } catch {
      // Keep the current page preference even if it cannot be remembered.
    }
    document.dispatchEvent(new Event("darasoft:motion"));
  }
  return (
    <button type="button" className="motionControl" onClick={toggleMotion}>
      {t(
        reduced ? "Enable motion" : stopped ? "Resume motion" : "Pause motion",
      )}
    </button>
  );
}
