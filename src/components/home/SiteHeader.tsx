"use client";
import { Ticker } from "./Ticker";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function SiteHeader({
  contactHref = "/contact",
}: {
  contactHref?: string;
}) {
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
        <Link className="logoLink" href="/" aria-label="DaraSoft home">
          <Image
            className="logo"
            src="/brand/darasoft-logo.png"
            preload
            sizes="(max-width: 560px) 150px, (max-width: 860px) 158px, 205px"
            width={470}
            height={114}
            alt="DaraSoft"
          />
        </Link>
        <nav className="desktopNav" aria-label="Primary navigation">
          <Link href="/services">Services</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="headerActions">
          <div className="language">
            <Link href="/" aria-current="page">
              EN
            </Link>{" "}
            <span>/</span> <Link href="/ro">RO</Link>
          </div>
          <Link className="cta" href={contactHref}>
            Start a project <span>↗</span>
          </Link>
        </div>
        <button
          ref={buttonRef}
          onClick={() => setOpen(!open)}
          type="button"
          className="menuButton"
          id="menuButton"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobilePanel"
        >
          <span className="menuLabel">Menu</span>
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
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobilePanelGrid shell">
          <div className="mobilePrimary">
            <Link href="/">
              <span>01</span>
              <strong>Home</strong>
              <b>↗</b>
            </Link>
            <Link href="/services">
              <span>02</span>
              <strong>Services</strong>
              <b>↗</b>
            </Link>
            <Link href="/solutions">
              <span>03</span>
              <strong>Solutions</strong>
              <b>↗</b>
            </Link>
            <Link href="/work">
              <span>04</span>
              <strong>Work</strong>
              <b>↗</b>
            </Link>
            <Link href="/about">
              <span>05</span>
              <strong>About</strong>
              <b>↗</b>
            </Link>
            <Link href={contactHref}>
              <span>06</span>
              <strong>Contact</strong>
              <b>↗</b>
            </Link>
          </div>
          <div className="mobileSecondary">
            <div>
              <p className="menuOverline">Capabilities</p>
              <p>
                Custom software · Web platforms · Mobile apps · UI/UX · QA · AI
                · Automation · Cloud
              </p>
            </div>
            <div>
              <p className="menuOverline">Direct</p>
              <a href="mailto:contact@dara-soft.com">contact@dara-soft.com ↗</a>
              <p>Romania · Europe · Remote</p>
            </div>
            <div className="mobileLang">
              <Link href="/">EN</Link>
              <span>/</span>
              <Link href="/ro">RO</Link>
            </div>
            <Link className="mobileMenuCta" href={contactHref}>
              Start a project <span>↗</span>
            </Link>
          </div>
        </div>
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
            ]}
          />
        </div>
      </nav>
    </header>
  );
}
