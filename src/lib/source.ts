/**
 * Where a visitor came from, read from the links we publish:
 * https://dara-soft.com/ro?sursa=tiktok&clip=magazin-online (clip is optional).
 * Same names as on darasofttrans.com. Used in the browser and on the server.
 */
const sources = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  google: "Google Business",
} as const;
type SourceKey = keyof typeof sources;
export type Source = { sursa: SourceKey; clip: string };

/** "Magazin Online" → "magazin-online": letters, digits and hyphens only. */
const slug = (value: string) =>
  value
    .slice(0, 200)
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .slice(0, 40)
    .replace(/^-|-$/g, "");

/** Anything that is not in the list is ignored, together with its clip. */
export function readSource(sursa: unknown, clip: unknown): Source | null {
  const key = typeof sursa === "string" ? sursa.trim().toLowerCase() : "";
  if (!Object.hasOwn(sources, key)) return null;
  return {
    sursa: key as SourceKey,
    clip: typeof clip === "string" ? slug(clip) : "",
  };
}

export const sourceName = (source: Source | null) =>
  source
    ? [sources[source.sursa], source.clip].filter(Boolean).join(" / ")
    : "Unknown or direct";
