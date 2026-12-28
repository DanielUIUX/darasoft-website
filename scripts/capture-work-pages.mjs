// Captures a live site's home page, top to footer, as stacked tiles for the
// scrolling window on a case-study page (src/components/work/CaseScroll.tsx):
// the desktop layout for wide screens and the phone layout for small ones.
//
// It needs Google Chrome and puppeteer-core, which is not a project dependency:
//   npm i --no-save puppeteer-core
//   node scripts/capture-work-pages.mjs pin-tiler=https://pintiler.ro/
//
// Tiles go to public/work/<slug>-scroll-<n>.jpg (desktop) and
// <slug>-scroll-m-<n>.jpg (phone), and are listed in src/lib/work-pages.json.
// A bar fixed to the bottom of the phone layout (tabs, a player) is saved once
// as <slug>-scroll-m-bar.jpg and shown over the page, as on the real site.
// Look at every tile before committing: cookie banners are declined or hidden
// and floating widgets are removed, but each site is different.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const targets = process.argv.slice(2);
const outDir = process.env.OUT_DIR ?? "public/work";
const manifestFile = process.env.MANIFEST ?? "src/lib/work-pages.json";
const layouts = {
  desktop: {
    width: 1440,
    height: 900,
    scale: 1.5,
    suffix: "",
    maxTiles: 14,
    quality: 78,
  },
  mobile: {
    width: 390,
    height: 844,
    scale: 2,
    suffix: "-m",
    maxTiles: 16,
    quality: 72,
  },
};
const phone =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Hides cookie banners, pop-ups over the page and, optionally, anything fixed low in the window. */
const hide = (page, floating) =>
  page.evaluate((floating) => {
    const found = [];
    for (const el of document.querySelectorAll("body *")) {
      const style = getComputedStyle(el);
      if (style.position !== "fixed") continue;
      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        Number(style.opacity) === 0
      )
        continue;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) continue;
      const name = (
        el.id +
        " " +
        el.className +
        " " +
        (el.getAttribute("role") || "")
      )
        .toString()
        .toLowerCase();
      const consent = /cookie|consent|gdpr|(^|[\s_-])cky-|cmplz/.test(name);
      const popup =
        rect.width * rect.height > innerWidth * innerHeight * 0.5 &&
        /popup|pop-up|modal|overlay|newsletter|backdrop|dialog|promo/.test(
          name,
        );
      // Chat bubbles, carts, players and "to top" buttons sit at the bottom of
      // the window; in a stitched page they would land in the middle of it.
      const low =
        floating &&
        rect.top >= innerHeight / 2 &&
        rect.top < innerHeight &&
        rect.left >= 0 &&
        rect.left < innerWidth;
      if (consent || popup || low) {
        found.push(name.trim().slice(0, 34));
        el.style.setProperty("display", "none", "important");
      }
    }
    return found;
  }, floating);

const browser = await puppeteer.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--hide-scrollbars", "--lang=ro-RO"],
});
const manifest = fs.existsSync(manifestFile)
  ? JSON.parse(fs.readFileSync(manifestFile, "utf8"))
  : {};
for (const target of targets) {
  const [slug, url] = target.split(/=(.*)/s);
  manifest[slug] = { ...manifest[slug] };
  for (const [layout, view] of Object.entries(layouts)) {
    // LAYOUTS=mobile recaptures one layout and keeps the other.
    if (process.env.LAYOUTS && !process.env.LAYOUTS.split(",").includes(layout))
      continue;
    const mobile = layout === "mobile";
    const page = await browser.newPage();
    await page.setViewport({
      width: view.width,
      height: view.height,
      deviceScaleFactor: view.scale,
      isMobile: mobile,
      hasTouch: mobile,
    });
    if (mobile) await page.setUserAgent(phone);
    try {
      await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    } catch (error) {
      console.log(slug, layout, "load:", error.message);
    }
    // Chat bubbles and newsletter pop-ups load late; a style rule catches them.
    await page.addStyleTag({
      content:
        '[class*="chaty"], [id*="chaty"], [class*="joinchat"], [class*="mailpoet_form_popup"], [class*="woofc-count"] { display: none !important; }',
    });
    await sleep(1500);
    const consent = await page.evaluate(() => {
      const words =
        /^(refuz|refuză|respinge|resping|reject|decline|deny|doar necesare|only necessary|necessary only|refuz toate|reject all|respinge toate)/i;
      const button = [
        ...document.querySelectorAll(
          "button, a, [role=button], input[type=button]",
        ),
      ].find(
        (el) =>
          words.test((el.innerText || el.value || "").trim()) &&
          el.offsetParent,
      );
      if (button) button.click();
      return button ? "declined" : "no decline button";
    });
    await sleep(800);
    const hidden = await hide(page, false);
    // Walk the page once so lazy images and scroll reveals are in their final state.
    const full = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y < full; y += view.height / 2) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await sleep(200);
    }
    hidden.push(...(await hide(page, false)));

    const tiles = [];
    const entry = { tiles };
    if (mobile) {
      // A bar fixed to the bottom edge is part of the design: keep one picture of it.
      // Taken with the page at the top, where the window and the page share coordinates.
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(900);
      const bar = await page.evaluate(() => {
        const solid = (el) => {
          const alpha = getComputedStyle(el)
            .backgroundColor.match(/rgba?\(([^)]+)\)/)?.[1]
            .split(",")[3];
          return (
            getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)" &&
            (alpha === undefined || Number(alpha) >= 0.6)
          );
        };
        let top = innerHeight;
        const bars = [];
        for (const el of document.querySelectorAll("body *")) {
          const style = getComputedStyle(el);
          if (
            style.position !== "fixed" ||
            style.display === "none" ||
            style.visibility === "hidden" ||
            Number(style.opacity) === 0
          )
            continue;
          const rect = el.getBoundingClientRect();
          if (
            rect.bottom < innerHeight - 6 ||
            rect.width < innerWidth - 10 ||
            rect.height < 36 ||
            rect.height > 120
          )
            continue;
          // An invisible full-width layer is not a bar.
          if (!solid(el) && ![...el.children].some(solid)) continue;
          top = Math.min(top, rect.top);
          bars.push(el);
        }
        if (!bars.length) return null;
        // Photograph the bar alone, over the page's own background.
        for (const el of document.querySelectorAll("body *")) {
          if (bars.some((bar) => bar.contains(el) || el.contains(bar)))
            continue;
          el.dataset.captureHidden = el.style.visibility;
          el.style.visibility = "hidden";
        }
        return { top: Math.floor(top) };
      });
      if (bar) {
        const file = `${slug}-scroll${view.suffix}-bar.jpg`;
        const height = view.height - bar.top;
        await page.screenshot({
          path: path.join(outDir, file),
          type: "jpeg",
          quality: 84,
          clip: { x: 0, y: bar.top, width: view.width, height },
        });
        entry.bar = {
          src: `/work/${file}`,
          width: view.width * view.scale,
          height: height * view.scale,
        };
        await page.evaluate(() => {
          for (const el of document.querySelectorAll("[data-capture-hidden]")) {
            el.style.visibility = el.dataset.captureHidden;
            delete el.dataset.captureHidden;
          }
        });
      }
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(1200);
    hidden.push(...(await hide(page, true)));
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    const count = Math.min(view.maxTiles, Math.ceil(height / view.height));
    for (let index = 0; index < count; index++) {
      const tileHeight = Math.min(view.height, height - index * view.height);
      if (tileHeight < 40) break;
      const file = `${slug}-scroll${view.suffix}-${index + 1}.jpg`;
      await page.screenshot({
        path: path.join(outDir, file),
        type: "jpeg",
        quality: view.quality,
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: index * view.height,
          width: view.width,
          height: tileHeight,
        },
      });
      tiles.push({
        src: `/work/${file}`,
        width: view.width * view.scale,
        height: tileHeight * view.scale,
      });
    }
    manifest[slug][layout] = entry;
    console.log(
      slug,
      layout,
      "| height",
      height,
      "| tiles",
      tiles.length,
      entry.bar ? "| bar " + entry.bar.height / view.scale + "px" : "",
      "|",
      consent,
      "| hidden:",
      [...new Set(hidden)].join("; ") || "none",
    );
    await page.close();
  }
}
fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + "\n");
await browser.close();
