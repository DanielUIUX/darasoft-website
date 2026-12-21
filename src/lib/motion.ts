/** The visitor's system setting decides whether the site animates. */
export function isMotionStopped() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
