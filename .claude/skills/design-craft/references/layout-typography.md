# Layout, Typography, Spacing and Color Systems

Concrete systems to make hierarchy decisions repeatable. Adapt values to the project's tokens when they exist.

## Contents
1. Layout model
2. Grids and composition
3. Spacing scale and rhythm
4. Type scale
5. Units and the fluid scaling system
6. Color tokens
7. Responsive strategy
8. Component conventions

---

## 1. Layout model

Every section uses two layers:

```html
<section class="section-name">          <!-- full width: backgrounds, full-bleed media -->
  <div class="container">               <!-- max-width, centered, padded content -->
    ...
  </div>
</section>
```

- Backgrounds stretch edge to edge; content is constrained (`max-width` around 1200–1440px, `margin-inline: auto`).
- Every content container has inline padding (about 48–56px desktop, 24px tablet, 16–20px mobile). Content never touches the viewport edge; avoid double padding on children.
- Decorative structure (grid lines, rules) aligns to the container, not the viewport, unless deliberately full-bleed.
- Images used as backgrounds go on the outer layer; content images go inside the container.

## 2. Grids and composition

- Use a 12-column grid on desktop for flexibility; compose with asymmetric spans (7/5, 8/4, 5/7, 4/8, offset by 1).
- Text columns: 45–75 characters. A wide container doesn't mean wide paragraphs.
- Create one strong alignment axis per section; hang secondary elements from it.
- Break the grid on purpose and rarely (an image bleeding off one side, an oversized number), so it reads as a decision.
- Vary section heights and densities. A good page has a rhythm like: big statement, dense list, airy proof, compact process, strong close.

## 3. Spacing scale and rhythm

Use a constrained scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.

- Inside a component: small steps (8–24).
- Between related groups: medium (32–48).
- Between sections: large (96–160 desktop, 64–96 mobile). Vary it slightly by section role; identical padding everywhere flattens the page.
- Proximity rule: the space between a heading and its content is smaller than the space above the heading.

## 4. Type scale

Pick a ratio (1.25 for UI-heavy, 1.333–1.5 for editorial) and stop at 6–8 sizes. Example editorial scale at 16px body:

| Role | Desktop | Mobile | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Display / H1 | 64–96px | 40–48px | 700 | 0.95–1.05 | -0.02 to -0.04em equivalent (in px) |
| H2 | 44–56px | 32–36px | 700 | 1.05–1.15 | slight negative |
| H3 | 24–32px | 22–26px | 700 | 1.2–1.3 | 0 |
| Lead / intro | 20–24px | 18–20px | 400–500 | 1.5 | 0 |
| Body | 16–18px | 16–17px | 400 | 1.55–1.7 | 0 |
| Labels, meta, nav, footer | 16px minimum | 16px | 500–700 | 1.4 | small positive if uppercase |
| Buttons / primary actions | 18px | 18px | 700 | 1.2 | 0 |

House rules (default unless the project says otherwise): nothing meaningful under 16px, buttons 18px/700, main headings 700.

Other type rules:
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs where supported.
- Avoid widows in headings at common widths (check 375, 768, 1280, 1440).
- Numbers in tables and stats: `font-variant-numeric: tabular-nums`.
- Load at most 2 families and the weights you use; `font-display: swap`; self-host or use the framework's font optimiser; preload the main text face.

## 5. Units and the fluid scaling system

Two valid approaches; follow the project's choice.

**A. Fluid `clamp()` tokens (default for new projects).**
```css
--step-h1: clamp(2.5rem, 1.2rem + 4.5vw, 6rem);
--space-section: clamp(4rem, 2rem + 6vw, 10rem);
```

**B. Viewport-proportional `em` system (good for pixel-faithful Figma builds).**
Body font-size scales with the container; everything else is in `em`, so the whole layout scales together:
```css
:root {
  --size-unit: 16;                 /* body px in the design */
  --size-container-ideal: 1440;    /* Figma frame width */
  --size-container-min: 992px;
  --size-container-max: 1440px;    /* cap so type doesn't balloon on wide screens */
  --size-container: clamp(var(--size-container-min), 100vw, var(--size-container-max));
  --size-font: calc(var(--size-container) / (var(--size-container-ideal) / var(--size-unit)));
}
body { font-size: var(--size-font); }
/* redefine ideal/min/max at ≤991 (834), ≤767 (550), ≤479 (390) */
```
Rules that prevent the classic bugs with this system:
- `line-height` is always **unitless** (Figma line-height ÷ font-size). `em` line-heights compound and create huge gaps.
- `letter-spacing` stays in **px** from the design for normal text; `em` compounds on large headings. Exception: giant display text (>10em) uses `em` (px ÷ font-size) so it scales.
- px only for 1px borders, shadows and letter-spacing.
- Make sure the scaled body size never drops below the 16px minimum on small breakpoints; clamp it if needed.

## 6. Color tokens

Define semantic tokens, never raw hex in components:

```css
--color-brand: #...;          /* from the logo */
--color-brand-ink: #...;      /* darkest brand tone for text/dark sections */
--color-bg: #...;             /* off-white, slightly tinted toward brand */
--color-surface: #...;
--color-text: #...;
--color-text-muted: #...;     /* still ≥4.5:1 on bg */
--color-border: #...;
--color-focus: #...;
--color-success/warning/danger: #...;
```

- Derive tints by mixing brand with white/ink (`color-mix(in oklch, var(--color-brand) 12%, white)`), not by picking new hues.
- Check every text/background pair for AA. Check focus ring contrast (3:1 against adjacent colors).
- Dark sections: don't just invert; reduce pure white text to a soft near-white and adjust link/accent colors for contrast.

## 7. Responsive strategy

- Mobile is designed, not derived. Decide what the mobile visitor needs first and in which order; it may differ from desktop.
- Breakpoints by content, commonly ≤1279, ≤991, ≤767, ≤479. Test at 320, 375, 390, 768, 1024, 1280, 1440, 1920.
- Multi-column → fewer columns → single column; side-by-side → stacked, with the most important item first.
- Navigation collapses where it stops fitting (often ≤991). A full-screen mobile menu with clear hierarchy, staged entrance, focus trap, Escape to close and body scroll lock beats a tiny dropdown.
- Touch targets ≥44×44px. No horizontal overflow at any width.
- Full-width buttons on small screens where the action is primary.

## 8. Component conventions

- Components in PascalCase, CSS classes in kebab-case (or the project's convention), CSS variables `--color-*`, `--space-*`, `--font-*`.
- Typed props; content passed in as data so copy lives in one place (and can be localised).
- Semantic HTML: `header`, `nav`, `main`, `section` with a heading, `article`, `footer`, lists for lists, `button` for actions, `a` for navigation.
- One `h1` per page; no skipped heading levels.
- Every `img` has `alt`, `width`, `height`; lazy-load below the fold; modern formats (AVIF/WebP) via the framework's image component.
