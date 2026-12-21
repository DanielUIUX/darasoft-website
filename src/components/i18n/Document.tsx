import type { ReactNode } from "react";
import { Schibsted_Grotesk } from "next/font/google";
import type { Locale } from "@/lib/i18n";
import { dictionaries } from "@/lib/translations";
import { clientMessageKeys } from "@/lib/locales/client-keys";
import { LocaleProvider } from "./LocaleProvider";
import { CookieConsent } from "@/components/navigation/CookieConsent";
import { VisitSource } from "@/components/navigation/VisitSource";
import { RouteScrollReset } from "@/components/navigation/RouteScrollReset";
import "@/app/globals.css";
import "./locale.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
});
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
    // Tells Next.js to skip the CSS smooth scrolling when the page changes.
    <html lang={locale} className={sans.variable} data-scroll-behavior="smooth">
      <body id="top">
        <LocaleProvider locale={locale} messages={messages}>
          {children}
          <CookieConsent />
          <RouteScrollReset />
        </LocaleProvider>
        {/* Page counts without cookies; the privacy policy describes them. */}
        <VisitSource />
      </body>
    </html>
  );
}
