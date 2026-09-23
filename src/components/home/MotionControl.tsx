"use client";

import { useEffect, useState } from "react";

export function MotionControl() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(paused);
    document.dispatchEvent(new Event("darasoft:motion"));
    return () => {
      delete document.documentElement.dataset.motionPaused;
    };
  }, [paused]);
  return (
    <button
      type="button"
      className="motionControl"
      aria-pressed={paused}
      onClick={() => setPaused((value) => !value)}
    >
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}
