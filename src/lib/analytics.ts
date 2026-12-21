/**
 * Google Analytics 4. Nothing is requested from Google until the visitor
 * accepts. Set NEXT_PUBLIC_GA_ID (G-XXXXXXXXXX) to switch it on.
 */
const id = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
const enabled = /^G-[A-Z0-9]+$/.test(id);
/** 13 months; the cookie policy states the same period. */
const cookieLifetime = 395 * 24 * 60 * 60;

type GtagWindow = Window & {
  dataLayer?: unknown[];
  [disable: `ga-disable-${string}`]: boolean;
};

export function startAnalytics() {
  if (!enabled) return;
  const w = window as unknown as GtagWindow;
  w[`ga-disable-${id}`] = false;
  if (document.getElementById("google-analytics")) return;

  w.dataLayer = w.dataLayer ?? [];
  // Google reads the arguments object itself, not an array.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: cookieLifetime,
  });
  const script = document.createElement("script");
  script.id = "google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

/** Stops measuring and deletes the cookies Google Analytics has set. */
export function stopAnalytics() {
  if (enabled) (window as unknown as GtagWindow)[`ga-disable-${id}`] = true;
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const host = location.hostname.split(".");
  names.forEach((name) => {
    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    for (let start = 0; start < host.length - 1; start++)
      document.cookie = `${expired}; Domain=.${host.slice(start).join(".")}`;
  });
}
