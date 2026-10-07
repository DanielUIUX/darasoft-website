/** OS preference stays the default; only an explicit visitor action overrides it. */
export function isMotionReduced() {
  return (
    document.documentElement.dataset.motionEnabled !== "true" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isMotionStopped() {
  return (
    isMotionReduced() ||
    document.documentElement.dataset.motionPaused === "true"
  );
}

export function subscribeMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  document.addEventListener("darasoft:motion", callback);
  return () => {
    media.removeEventListener("change", callback);
    document.removeEventListener("darasoft:motion", callback);
  };
}
