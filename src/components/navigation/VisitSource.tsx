"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { readSource, type Source } from "@/lib/source";

// Kept in memory and in the address only. The cookie policy says that nothing
// but the cookie choice is saved in the browser.
let current: Source | null = null;
let landed = false;

const fromAddress = (params: URLSearchParams) =>
  readSource(params.get("sursa"), params.get("clip"));

function write(params: URLSearchParams, source: Source) {
  params.set("sursa", source.sursa);
  if (source.clip) params.set("clip", source.clip);
  else params.delete("clip");
}

/** The source to send along with the contact form. */
export const visitSource = () => current;

/**
 * Visits from our own links show up in Vercel, under Pages, as /sursa/tiktok
 * or /sursa/tiktok/clip-name. Other parameters are dropped: Facebook, for
 * example, adds a code that identifies the visitor.
 */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url);
  const source = landed ? null : fromAddress(url.searchParams);
  landed = true;
  if (source)
    url.pathname = ["/sursa", source.sursa, source.clip]
      .filter(Boolean)
      .join("/");
  url.search = "";
  return { ...event, url: url.href };
}

/** Counts visits and remembers which of our links brought the visitor. */
export function VisitSource() {
  const pathname = usePathname();

  // A new link replaces the source; otherwise the known one goes back into the
  // address, so it survives a reload.
  useEffect(() => {
    const url = new URL(window.location.href);
    const found = fromAddress(url.searchParams);
    if (found) {
      current = found;
    } else if (current) {
      write(url.searchParams, current);
      window.history.replaceState(null, "", url);
    }
  }, [pathname]);

  // Links that load a new document, such as the language switch, carry it on.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!current) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.getAttribute("href")!.startsWith("#")) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;
      // Links inside the page keep its address, or the browser would reload it.
      if (url.pathname === window.location.pathname && url.hash)
        url.search = window.location.search;
      write(url.searchParams, current);
      link.href = url.href;
    };
    const events = ["click", "auxclick", "contextmenu"] as const;
    events.forEach((name) => document.addEventListener(name, onClick, true));
    return () =>
      events.forEach((name) =>
        document.removeEventListener(name, onClick, true),
      );
  }, []);

  return <Analytics beforeSend={beforeSend} />;
}
