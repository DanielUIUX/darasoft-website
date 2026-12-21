/** Local storage key for the visitor's choice about statistics cookies. */
export const consentKey = "darasoft-cookie-consent";
/** The choice is asked again after about six months. */
const lifetime = 180 * 24 * 60 * 60 * 1000;

export type Consent = "accepted" | "refused";

const CHANGE = "darasoft:consent";
const OPEN = "darasoft:consent-open";
// Keeps the choice for this visit when browser storage is blocked.
let current: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(consentKey) ?? "null");
    if (
      (saved?.choice === "accepted" || saved?.choice === "refused") &&
      Date.now() - Number(saved.at) < lifetime
    )
      return saved.choice;
    return saved ? null : current;
  } catch {
    return current;
  }
}

export function saveConsent(choice: Consent) {
  current = choice;
  try {
    localStorage.setItem(
      consentKey,
      JSON.stringify({ choice, at: Date.now() }),
    );
  } catch {
    // The choice still holds until the page is closed.
  }
  document.dispatchEvent(new Event(CHANGE));
}

export function subscribeConsent(callback: () => void) {
  document.addEventListener(CHANGE, callback);
  window.addEventListener("storage", callback);
  return () => {
    document.removeEventListener(CHANGE, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Shows the banner again, from the "Cookie settings" button. */
export function openConsent() {
  document.dispatchEvent(new Event(OPEN));
}
export function onOpenConsent(callback: () => void) {
  document.addEventListener(OPEN, callback);
  return () => document.removeEventListener(OPEN, callback);
}
