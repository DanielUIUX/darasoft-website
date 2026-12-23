"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale, useTranslator } from "@/components/i18n/LocaleProvider";
import { startAnalytics, stopAnalytics } from "@/lib/analytics";
import {
  onOpenConsent,
  openConsent,
  readConsent,
  saveConsent,
  subscribeConsent,
  type Consent,
} from "@/lib/consent";
import { localizedPath } from "@/lib/i18n";
import "./cookie-consent.css";

/** Asks once about statistics cookies; both answers are equally easy. */
export function CookieConsent() {
  const t = useTranslator();
  const locale = useLocale();
  const panel = useRef<HTMLElement>(null);
  const [reopened, setReopened] = useState(false);
  // "pending" on the server, so the banner never flashes for those who chose.
  const consent = useSyncExternalStore<Consent | null | "pending">(
    subscribeConsent,
    readConsent,
    () => "pending",
  );

  useEffect(() => {
    if (consent === "accepted") startAnalytics();
    else if (consent !== "pending") stopAnalytics();
  }, [consent]);
  useEffect(() => onOpenConsent(() => setReopened(true)), []);
  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  if (consent !== null && !reopened) return null;

  function choose(choice: Consent) {
    saveConsent(choice);
    setReopened(false);
  }
  /** Closing is never consent: without an earlier choice it means refuse. */
  function close() {
    if (consent === null) saveConsent("refused");
    setReopened(false);
  }

  return (
    <section
      ref={panel}
      tabIndex={-1}
      className="cookieConsent"
      aria-label={t("Cookies")}
    >
      <button
        type="button"
        className="cookieConsentClose"
        aria-label={t("Close")}
        title={t("Close")}
        onClick={close}
      >
        <span aria-hidden="true">{"\u00D7"}</span>
      </button>
      <p>
        <strong>{t("This site uses cookies")}</strong>{" "}
        {t(
          "With your consent, we use Google Analytics cookies to see which pages are useful. No advertising.",
        )}{" "}
        <Link href={localizedPath("/cookies", locale)}>
          {t("Cookie policy")}
        </Link>
      </p>
      <div className="cookieConsentActions">
        <button
          type="button"
          className="cookieConsentRefuse"
          onClick={() => choose("refused")}
        >
          {t("Refuse")}
        </button>
        <button type="button" onClick={() => choose("accepted")}>
          {t("Accept")}
        </button>
      </div>
    </section>
  );
}

export function CookieSettingsButton() {
  const t = useTranslator();
  return (
    <button type="button" className="cookieSettings" onClick={openConsent}>
      {t("Cookie settings")}
    </button>
  );
}
