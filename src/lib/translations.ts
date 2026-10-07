import en from "./locales/en.json";
import ro from "./locales/ro.json";
import { createTranslator, type Locale } from "./i18n";
export type MessageKey = keyof typeof en;
export type Dictionary = Record<MessageKey, string>;
export const dictionaries: Record<Locale, Dictionary> = { en, ro };

export function getTranslator(locale: Locale) {
  return createTranslator(locale, dictionaries[locale]);
}
