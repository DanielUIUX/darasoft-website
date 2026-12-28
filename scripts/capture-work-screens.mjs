// Captures the phone screens shown next to the "What we built" rows of a case
// study (src/components/work/ScopeScreens.tsx): one screen per row, in the
// order of `built` in src/lib/projects.ts.
//
// It needs Google Chrome and puppeteer-core, which is not a project dependency:
//   npm i --no-save puppeteer-core
//   node scripts/capture-work-screens.mjs            (every project)
//   node scripts/capture-work-screens.mjs pin-tiler  (one project)
//
// Screens go to public/work/<slug>-screen-<n>.jpg. `at` is a piece of text on
// the page; the capture starts just above it. Look at every screen before
// committing.
import puppeteer from "puppeteer-core";
import path from "node:path";

const outDir = process.env.OUT_DIR ?? "public/work";
const pages = {
  "pin-tiler": [
    { url: "https://pintiler.ro/magazin/" },
    { url: "https://pintiler.ro/", at: "Calculează necesarul de clipsuri" },
    { url: "https://pintiler.ro/", at: "Livrare rapidă în România" },
    { url: "https://pintiler.ro/servicii-montaj/" },
  ],
  "bulbi-de-crini": [
    { url: "https://bulbi-de-crini.ro/", at: "Cumpără pe Categorii" },
    {
      url: "https://bulbi-de-crini.ro/produs/pachet-promotional-50-crini-mix/",
    },
    { url: "https://bulbi-de-crini.ro/my-account/" },
  ],
  eldad: [
    { url: "https://eldad.ro/doneaza/" },
    { url: "https://eldad.ro/", at: "Radio Eldad" },
    { url: "https://eldad.ro/media/" },
  ],
  "eldad-shop": [
    { url: "https://eldadshop.ro/shop/" },
    { url: "https://eldadshop.ro/produs/intrebarile-generatiei/" },
  ],
  terrapav: [
    { url: "https://terrapav.ro/produsele-noastre/", at: "Pavaj liniar" },
    { url: "https://terrapav.ro/contact/", at: "TELEFON" },
    { url: "https://terrapav.ro/", at: "CUM LUCRĂM NOI" },
  ],
  blueberrycurrant: [
    { url: "https://blueberrycurrant.com/products/" },
    { url: "https://blueberrycurrant.com/contact-us/" },
    { url: "https://blueberrycurrant.com/", at: "Who We Supply?" },
  ],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const only = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--hide-scrollbars", "--lang=ro-RO"],
});
for (const [slug, screens] of Object.entries(pages)) {
  if (only.length && !only.includes(slug)) continue;
  // One tab per project, so a declined cookie banner stays declined.
  const page = await browser.newPage();
  await page.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await page.setUserAgent(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  );
  for (const [index, screen] of screens.entries()) {
    try {
      await page.goto(screen.url, {
        waitUntil: "networkidle2",
        timeout: 60000,
      });
    } catch (error) {
      console.log(slug, index + 1, "load:", error.message);
    }
    // Chat bubbles and newsletter pop-ups load late; a style rule catches them.
    await page.addStyleTag({
      content:
        '[class*="chaty"], [id*="chaty"], [class*="joinchat"], [class*="mailpoet_form_popup"] { display: none !important; }',
    });
    await sleep(1200);
    const consent = await page.evaluate(() => {
      const words =
        /^(refuz|refuză|respinge|resping|reject|decline|deny|doar necesare|only necessary|necessary only)/i;
      const button = [
        ...document.querySelectorAll("button, a, [role=button]"),
      ].find(
        (el) => words.test((el.innerText || "").trim()) && el.offsetParent,
      );
      if (button) button.click();
      const hidden = [];
      for (const el of document.querySelectorAll("body *")) {
        if (getComputedStyle(el).position !== "fixed") continue;
        const name = (el.id + " " + el.className).toString().toLowerCase();
        if (/cookie|consent|gdpr|(^|[\s_-])cky-|cmplz/.test(name)) {
          hidden.push(name.trim().slice(0, 30));
          el.style.setProperty("display", "none", "important");
        }
      }
      return (
        (button ? "declined" : "no banner button") +
        (hidden.length ? ", hid " + hidden.join("; ") : "")
      );
    });
    await sleep(600);
    // Walk the page once so lazy images and scroll reveals are in place.
    const full = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y < Math.min(full, 12000); y += 500) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await sleep(120);
    }
    const found = await page.evaluate((text) => {
      if (!text) {
        window.scrollTo(0, 0);
        return "top";
      }
      const wanted = text.toLowerCase();
      const matches = [...document.querySelectorAll("body *")].filter(
        (el) =>
          el.offsetParent &&
          el.children.length < 4 &&
          (el.innerText || "")
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase()
            .startsWith(wanted),
      );
      const target = matches.sort(
        (a, b) => a.innerText.length - b.innerText.length,
      )[0];
      if (!target) return "NOT FOUND: " + text;
      const top = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, Math.max(0, top - 150));
      return "at " + Math.round(top);
    }, screen.at);
    await sleep(1400);
    // Newsletter and promotion pop-ups that open over the page.
    const popups = await page.evaluate(() => {
      const hidden = [];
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
        const name = (
          el.id +
          " " +
          el.className +
          " " +
          (el.getAttribute("role") || "")
        )
          .toString()
          .toLowerCase();
        const covers =
          rect.width * rect.height > innerWidth * innerHeight * 0.5;
        if (
          covers &&
          /popup|pop-up|modal|overlay|newsletter|backdrop|dialog|promo/.test(
            name,
          )
        ) {
          hidden.push(name.trim().slice(0, 40));
          el.style.setProperty("display", "none", "important");
        }
      }
      return hidden;
    });
    if (popups.length) await sleep(300);
    const file = `${slug}-screen-${index + 1}.jpg`;
    await page.screenshot({
      path: path.join(outDir, file),
      type: "jpeg",
      quality: 80,
    });
    console.log(
      file,
      "|",
      found,
      "|",
      consent,
      popups.length ? "| closed " + popups.join("; ") : "",
    );
  }
  await page.close();
}
await browser.close();
