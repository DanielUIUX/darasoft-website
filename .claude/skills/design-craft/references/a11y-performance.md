# Ship Check: Accessibility, Performance, SEO Basics

Run before calling any page or screen done. Verify in a real browser (Playwright or similar) at several widths, not only by reading code.

## Accessibility (WCAG 2.2 AA)

- [ ] One `h1`, logical heading order, landmarks (`header`, `nav`, `main`, `footer`)
- [ ] Skip-to-content link
- [ ] Text contrast ≥4.5:1 (≥3:1 for large text ≥24px or 19px bold); UI boundaries and focus rings ≥3:1
- [ ] Visible `:focus-visible` style on every interactive element; logical tab order; no keyboard traps (except intentional focus containment in open modals/menus, with Escape to close and focus restored on close)
- [ ] Links are `<a>`, actions are `<button>`; icon-only controls have `aria-label`
- [ ] Every form field has a visible `<label>`; errors linked with `aria-describedby`; status messages announced (`aria-live="polite"`)
- [ ] Images: meaningful `alt`; decorative images `alt=""`
- [ ] Meaningful text ≥16px (house rule), buttons 18px/700
- [ ] Touch targets ≥44×44px
- [ ] Works at 200% zoom and 320px width without horizontal scroll or clipped text
- [ ] `prefers-reduced-motion: reduce` disables non-essential motion; auto-moving content (tickers, carousels) has pause
- [ ] `lang` attribute correct per locale

## Performance (Core Web Vitals as release criteria)

Targets: LCP < 2.5s, INP < 200ms, CLS < 0.1 (field data at p75).

- [ ] Hero/LCP image sized correctly, modern format, `priority`/preload, no lazy-loading on it
- [ ] All media has width/height or aspect-ratio (no layout shift)
- [ ] Fonts: ≤2 families, subset, self-hosted or framework-optimised, `font-display: swap`, matched fallback metrics
- [ ] JS: server-render static content; client JS only for interactive parts; no animation library for trivial effects; third-party scripts deferred
- [ ] Animations use `transform`/`opacity`; no layout-thrashing scroll handlers (use `IntersectionObserver`, `requestAnimationFrame`)
- [ ] No heavy video autoplay on mobile; posters for video
- [ ] Production build passes; check bundle size

## SEO and metadata basics

- [ ] Unique `<title>` (50–60 chars) and meta description (150–160) per page, per locale
- [ ] Canonical URL; hreflang for locales (reciprocal, with x-default)
- [ ] Open Graph and Twitter tags with a real share image
- [ ] Clean, lowercase, hyphenated URLs
- [ ] robots.txt and sitemap.xml (keep `noindex` on previews until launch)
- [ ] Structured data where it fits (Organization, WebSite, BreadcrumbList, Article/CaseStudy, FAQPage only for real FAQs)
- [ ] Descriptive internal link text (not "click here")

## Responsive verification

Screenshot and inspect at 320, 375, 390, 768, 1024, 1280, 1440. For each: no horizontal overflow, readable type, sensible stacking order, adequate tap targets, nothing hidden or cut off, nav works, images not distorted.
