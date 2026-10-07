export const locales = ["en", "ro"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeInfo: Record<Locale, { openGraph: string }> = {
  en: { openGraph: "en_GB" },
  ro: { openGraph: "ro_RO" },
};
export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
export function unlocalizedPath(path: string) {
  const [pathname, ...tail] = path.split(/(?=[?#])/);
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts.splice(1, 1);
  return (parts.join("/") || "/") + tail.join("");
}
export function localizedPath(path: string, locale: Locale = defaultLocale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = unlocalizedPath(path);
  if (locale === defaultLocale) return bare;
  return `/${locale}${bare === "/" ? "" : bare.startsWith("/#") || bare.startsWith("/?") ? bare.slice(1) : bare}`;
}
/** Exact English source messages are stable keys; EN is returned byte-for-byte. */
export function createTranslator(
  locale: Locale,
  dictionary: Readonly<Record<string, string>>,
) {
  return function t<T>(value: T): T {
    if (typeof value !== "string" || locale === defaultLocale) return value;
    const key = value.trim().replace(/\s+/g, " ");
    const translated = dictionary[key];
    if (!translated) return value;
    const prefix = value.match(/^\s*/)?.[0] ?? "";
    const suffix = value.match(/\s*$/)?.[0] ?? "";
    return (prefix + translated + suffix) as T;
  };
}
