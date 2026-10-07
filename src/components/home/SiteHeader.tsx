"use client";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { localizedPath } from "@/lib/i18n";
import { useLocale, useTranslator } from "@/components/i18n/LocaleProvider";

import { Ticker } from "./TickerTrack";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
export function SiteHeader({
  contactHref = "/contact",
}: {
  contactHref?: string;
}) {
  const locale = useLocale();
  const t = useTranslator();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.menuOpen = "true";
    document.dispatchEvent(new Event("darasoft:menu"));
    const background = [
      document.querySelector("main"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);
    background.forEach((el) => {
      el.inert = true;
    });
    const syncTop = () => {
      const header = headerRef.current;
      if (header)
        panelRef.current?.style.setProperty(
          "--menu-top",
          header.getBoundingClientRect().bottom + "px",
        );
    };
    syncTop();
    const resize = () => {
      syncTop();
      if (window.innerWidth > 1180) setOpen(false);
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [
        buttonRef.current,
        ...Array.from(
          panelRef.current?.querySelectorAll<HTMLElement>("a[href],button") ??
            [],
        ),
      ].filter(
        (el): el is HTMLElement => !!el && el.getClientRects().length > 0,
      );
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        items.at(-1)?.focus();
      } else if (
        !event.shiftKey &&
        (index === items.length - 1 || index === -1)
      ) {
        event.preventDefault();
        items[0]?.focus();
      }
    };
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      delete document.body.dataset.menuOpen;
      document.dispatchEvent(new Event("darasoft:menu"));
      background.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("resize", resize);
      document.removeEventListener("keydown", keydown);
      previousFocus?.focus();
    };
  }, [open]);
  return (
    <header
      ref={headerRef}
      className={open ? "siteHeader open" : "siteHeader"}
      id="siteHeader"
    >
      <div className="shell headerInner">
        <Link
          className="logoLink"
          href={localizedPath("/", locale)}
          aria-label={t("DaraSoft home")}
        >
          <Image
            className="logo"
            src="/brand/darasoft-logo.png"
            preload
            sizes="(max-width: 560px) 150px, (max-width: 860px) 158px, 205px"
            width={470}
            height={114}
            alt={t("DaraSoft")}
          />
        </Link>
        <nav className="desktopNav" aria-label={t("Primary navigation")}>
          <Link href={localizedPath("/services", locale)}>{t("Services")}</Link>
          <Link href={localizedPath("/solutions", locale)}>
            {t("Solutions")}
          </Link>
          <Link href={localizedPath("/work", locale)}>{t("Work")}</Link>
          <Link href={localizedPath("/about", locale)}>{t("About")}</Link>
          <Link href={localizedPath("/contact", locale)}>{t("Contact")}</Link>
        </nav>
        <div className="headerActions">
          <LanguageSwitcher />
          <Link className="cta" href={localizedPath(contactHref, locale)}>
            {t("Start a project ")}
            <span>{"\u2197"}</span>
          </Link>
        </div>
        <LanguageSwitcher className="mobileHeaderLang" />
        <button
          ref={buttonRef}
          onClick={() => setOpen(!open)}
          type="button"
          className="menuButton"
          id="menuButton"
          aria-label={t(open ? "Close menu" : "Open menu")}
          aria-expanded={open}
          aria-controls="mobilePanel"
        >
          <span className="menuLabel">{t(open ? "Close" : "Menu")}</span>
          <span className="menuGlyph" aria-hidden="true">
            <i></i>
            <i></i>
          </span>
        </button>
      </div>
      <nav
        ref={panelRef}
        inert={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="mobilePanel"
        id="mobilePanel"
        data-lenis-prevent=""
        aria-label={t("Mobile navigation")}
        aria-hidden={!open}
      >
        <div className="mobilePanelBody">
          <div className="mobilePanelGrid shell">
            <div className="mobilePrimary">
              <Link href={localizedPath("/", locale)}>
                <span>{"01"}</span>
                <strong>{t("Home")}</strong>
                <b>{"\u2197"}</b>
              </Link>
              <Link href={localizedPath("/services", locale)}>
                <span>{"02"}</span>
                <strong>{t("Services")}</strong>
                <b>{"\u2197"}</b>
              </Link>
              <Link href={localizedPath("/solutions", locale)}>
                <span>{"03"}</span>
                <strong>{t("Solutions")}</strong>
                <b>{"\u2197"}</b>
              </Link>
              <Link href={localizedPath("/work", locale)}>
                <span>{"04"}</span>
                <strong>{t("Work")}</strong>
                <b>{"\u2197"}</b>
              </Link>
              <Link href={localizedPath("/about", locale)}>
                <span>{"05"}</span>
                <strong>{t("About")}</strong>
                <b>{"\u2197"}</b>
              </Link>
              <Link href={localizedPath(contactHref, locale)}>
                <span>{"06"}</span>
                <strong>{t("Contact")}</strong>
                <b>{"\u2197"}</b>
              </Link>
            </div>
            <div className="mobileSecondary">
              <div>
                <p className="menuOverline">{t("Capabilities")}</p>
                <p>
                  {t(
                    "Custom software \u00B7 Web platforms \u00B7 Mobile apps \u00B7 UI/UX \u00B7 QA \u00B7 AI \u00B7 Automation \u00B7 Cloud",
                  )}
                </p>
              </div>
              <div>
                <p className="menuOverline">{t("Direct")}</p>
                <a
                  href={localizedPath("mailto:contact@dara-soft.com", locale)}
                >
                  {t("contact@dara-soft.com \u2197")}
                </a>
                <p>{t("Romania \u00B7 Europe \u00B7 Remote")}</p>
              </div>
              <LanguageSwitcher className="mobileLang" />
              <Link
                className="mobileMenuCta"
                href={localizedPath(contactHref, locale)}
              >
                {t("Start a project ")}
                <span>{"\u2197"}</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mobileMenuBottom">
          <Link
            className="mobileMenuCta mobileMenuCtaFixed"
            href={localizedPath(contactHref, locale)}
          >
            {t("Start a project ")}
            <span aria-hidden="true">{"\u2197"}</span>
          </Link>
          <div className="mobileMenuRail" aria-hidden="true">
            <Ticker
              trackClass="menuTickerTrack"
              setClass="menuTickerSet"
              items={[
                "DARASOFT",
                "SOFTWARE",
                "PRODUCT DESIGN",
                "ENGINEERING",
                "QA",
                "CLOUD",
                "AI",
                "AUTOMATION",
              ].map(t)}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
