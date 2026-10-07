"use client";
import { createContext, useContext, type ReactNode } from "react";
import { createTranslator, type Locale } from "@/lib/i18n";
type LocaleContextValue = {
  locale: Locale;
  messages: Readonly<Record<string, string>>;
};
const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  messages: {},
});
export function LocaleProvider({
  locale,
  messages,
  children,
}: LocaleContextValue & { children: ReactNode }) {
  return (
    <LocaleContext.Provider value={{ locale, messages }}>
      {children}
    </LocaleContext.Provider>
  );
}
export function useLocale() {
  return useContext(LocaleContext).locale;
}
export function useTranslator() {
  const { locale, messages } = useContext(LocaleContext);
  return createTranslator(locale, messages);
}
