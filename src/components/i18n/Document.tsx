import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { dictionaries } from "@/lib/translations";
import { clientMessageKeys } from "@/lib/locales/client-keys";
import { LocaleProvider } from "./LocaleProvider";
import { RouteScrollReset } from "@/components/navigation/RouteScrollReset";
import "@/app/globals.css";
import "./locale.css";
export function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const messages = Object.fromEntries(
    clientMessageKeys.map((key) => [key, dictionaries[locale][key]]),
  );
  return (
    <html lang={locale}>
      <body id="top">
        <LocaleProvider locale={locale} messages={messages}>
          <RouteScrollReset />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
