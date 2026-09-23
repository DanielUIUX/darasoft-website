# DaraSoft V2

Standalone rebuild of the DaraSoft corporate / marketing website. This project is intentionally isolated from Velora and DaraSoft Transport.

## Stack
- Next.js 16.3.3 (App Router)
- React 19
- TypeScript
- Custom CSS design system — no purchased theme or UI kit
- Vercel-ready

## Internationalization
- English is the default public URL: `/`
- Romanian: `/ro`
- Other locales can be added later without changing the information architecture.
- `src/proxy.ts` rewrites clean unprefixed English URLs internally.
- Locale copy lives in `src/lib/i18n.ts`.

## Current design checkpoint
- Full visual reset from the initial dark / SaaS direction
- Official DaraSoft logo on a high-contrast white header
- Light editorial base using DaraSoft Blue `#004AAD` and Navy `#04234F`
- Asymmetric hero with typographic capability poster instead of a fake dashboard
- Full service coverage presented as an editorial service index
- Selected Work treatments that intentionally vary by project
- Five-step delivery process
- DaraSoft positioning / trust section
- Contact CTA and full footer
- Responsive desktop, tablet and mobile layouts

## Service coverage
The current information architecture preserves all major services communicated by DaraSoft:
Web Development, Mobile App Development, UI/UX Design, QA & Testing, AI & Machine Learning, DevOps & Cloud Infrastructure, Integrations & Automation, Technology Consulting, and Maintenance & Support.

## Local development
```bash
npm install
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/ro`.

A standalone static design preview is also available as `preview.html` and can be opened directly without installing dependencies.

## Safety / repository scope
Do not copy this into or commit it to the Velora or `DaraSoft-Projects/darasoft-transport` repositories. Create a dedicated repository named `darasoft-v2` before connecting it to Vercel.

### Typography baseline
DaraSoft V2 uses a strict readability baseline: meaningful text never drops below 16px at any breakpoint. Navigation/footer/body/metadata are 16px minimum; action and button labels are 18px and bold. Mobile copy is not reduced below the desktop readability baseline.

## Checkpoint 05
- Added a dedicated DaraSoft × Check8ge strategic partnership section.
- Replaced the email-only CTA with a structured project inquiry form.
- Contact form uses `/api/contact`; with Resend env vars it sends directly, otherwise it falls back to the visitor's email client.
- Rebuilt the footer as a larger dark brand surface with capability/navigation/contact columns, animated signal rail and subtle grid/scanner treatment.
- Added lightweight reveal-on-scroll and editorial micro-motion with reduced-motion support.

## Brand assets — Checkpoint 06

- Navbar uses `public/brand/darasoft-logo.png` (official blue symbol + dark wordmark).
- Footer uses `public/brand/darasoft-logo-on-dark.png` (official white variant).
- Original 470×114 PNG assets are used without recompression; CSS only scales them down.
- Navbar target size: ~46px high desktop, ~36–37px high mobile.
- Footer target size: ~52px high desktop, ~49px high mobile.

## Checkpoint 07 — embedded official logos in standalone preview
- Navbar uses the exact uploaded `logo-darasoft.png`.
- Footer uses the exact uploaded `logo-transparent-alb.png`.
- `preview.html` embeds both PNGs as data URIs so the standalone sandbox preview cannot lose the assets.
- Project copies remain in `public/brand/` for the actual Next.js implementation.

## Checkpoint 08 — 2026/2027 homepage refinement
- Preserved the approved light/editorial DaraSoft direction and rebuilt the homepage visual hierarchy around a more distinctive brand signal system.
- Added a sticky translucent navigation treatment using the official DaraSoft logo.
- Reworked the hero into a large editorial composition with a brand-specific circuit/signal visual instead of a generic SaaS dashboard.
- Kept all 9 public DaraSoft service areas and upgraded the service index with a more interactive row treatment.
- Rebuilt Selected Work as three large case-study surfaces with project-specific visual languages rather than repeated cards.
- Refined the DaraSoft × Check8ge section as a workflow/compliance signal composition.
- Added modern but restrained motion: reveal-on-scroll, pointer response in the hero, moving capability/footer rails, progressive process signal, and hover depth.
- Retained the typography accessibility baseline: no meaningful visible text below 16px; action text remains 18px / bold.
- Kept the standalone preview self-contained by embedding the official navbar and footer logos.

## Checkpoint 09 — Fluid motion system

Homepage motion was upgraded without changing the approved visual direction:

- continuous pixel-smooth capability ribbon (JS requestAnimationFrame, refresh-rate independent)
- continuous footer signal ticker in reverse direction
- new two-lane kinetic delivery rail: Discover / Design / Build / Test / Launch / Improve
- staggered page-load entrance for header and hero
- blur + translate + scale entrance animations for sections, services, cases, process and about items
- scroll progress line at the very top
- sticky header compacts softly after scroll
- subtle scroll parallax on project visuals and hero signal halo
- Check8ge visual receives a restrained pointer-follow spotlight
- process progress line now fills according to viewport progress
- motion respects prefers-reduced-motion
- typography rule remains: meaningful text >= 16px; primary CTA text = 18px bold

## Checkpoint 10 — desktop motion + multi-page navigation
- Converted the prototype navigation from one-page anchors to dedicated routes/pages: Home, Services, Solutions, Work, About, Contact.
- Added standalone page shells for `services.html`, `solutions.html`, `work.html`, `about.html`, `contact.html`, plus a Romanian route prototype `ro.html`.
- Rebuilt the mobile/tablet burger interaction as a full-screen dark navigation layer with numbered links, secondary capabilities/contact information, language controls and a dedicated CTA.
- Reworked the footer logo integration: the official white DaraSoft logo is smaller, constrained to its native aspect ratio and separated from the large footer headline in a dedicated brand plate.
- Continuous service/delivery/footer rails now have CSS-native infinite motion as the baseline, so they do not depend on requestAnimationFrame to animate on desktop.
- Added CSS-native desktop first-load and scroll-view animations in addition to JavaScript enhancement.
- Added subtle signal-line, tag and halo motion to the hero visual.
- `prefers-reduced-motion` is still respected for accessibility.
