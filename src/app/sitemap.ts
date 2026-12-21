import type { MetadataRoute } from "next";
import { locales, localizedPath } from "@/lib/i18n";
import { origin, publicPaths } from "@/lib/metadata";

/** Every page in every language, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, locale: (typeof locales)[number]) =>
    new URL(localizedPath(path, locale), origin).href;
  return publicPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(path, locale),
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [language, url(path, language)]),
        ),
      },
    })),
  );
}
