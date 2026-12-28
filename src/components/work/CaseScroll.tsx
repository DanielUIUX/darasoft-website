import Image from "next/image";
import { CaseScrollMotion } from "./CaseScrollMotion";
import "./case-scroll.css";

export type PageTile = { src: string; width: number; height: number };
/** A site captured top to footer, in both layouts. See scripts/capture-work-pages.mjs. */
export type CapturedPage = {
  desktop: { tiles: PageTile[] };
  /** `bar`: what the site keeps fixed to the bottom of a phone screen. */
  mobile: { tiles: PageTile[]; bar?: PageTile };
};

function Strip({
  tiles,
  alt,
  sizes,
  priority = false,
}: {
  tiles: readonly PageTile[];
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="caseScrollStrip">
      {tiles.map((tile, index) => (
        <Image
          key={tile.src}
          src={tile.src}
          // The first tile describes the page; the rest continue it.
          alt={index ? "" : alt}
          width={tile.width}
          height={tile.height}
          sizes={sizes}
          priority={priority && index === 0}
          loading={priority && index === 0 ? undefined : "lazy"}
        />
      ))}
    </div>
  );
}

/**
 * The project's real site, scrolling inside a browser window on wide screens
 * and inside a phone on small ones. Rendered showing the top of the page, so it
 * is complete without JavaScript; CaseScrollMotion then moves the page as the
 * visitor scrolls.
 */
export function CaseScroll({
  page,
  alt,
  mobileAlt,
  address,
}: {
  page: CapturedPage;
  alt: string;
  mobileAlt: string;
  address?: string;
}) {
  const { bar } = page.mobile;
  return (
    <div className="caseScroll" id="caseScroll">
      <figure className="caseBrowser caseScrollDesktop" data-case-frame="">
        <div className="screenBar" aria-hidden="true">
          <i />
          <i />
          <i />
          {address && <span>{address}</span>}
        </div>
        <div className="caseScrollView">
          <Strip
            tiles={page.desktop.tiles}
            alt={alt}
            sizes="(max-width: 899px) 1px, (max-width: 1280px) 100vw, 1200px"
            priority
          />
          <i className="caseScrollThumb" aria-hidden="true" />
        </div>
      </figure>
      <figure className="screenMobile caseScrollPhone" data-case-frame="">
        <div className="caseScrollView">
          <Strip
            tiles={page.mobile.tiles}
            alt={mobileAlt}
            sizes="(min-width: 900px) 1px, 320px"
          />
          {bar && (
            <Image
              className="caseScrollBar"
              src={bar.src}
              alt=""
              width={bar.width}
              height={bar.height}
              sizes="(min-width: 900px) 1px, 320px"
            />
          )}
          <i className="caseScrollThumb" aria-hidden="true" />
        </div>
      </figure>
      <CaseScrollMotion />
    </div>
  );
}
