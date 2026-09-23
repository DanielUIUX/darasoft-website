export const locales = ["en", "ro"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
/** Route convention for future locale pages; this checkpoint publishes only English. */
export function localizedPath(path: string, locale: Locale = defaultLocale) {
  return locale === defaultLocale
    ? path
    : "/" + locale + (path === "/" ? "" : path);
}
