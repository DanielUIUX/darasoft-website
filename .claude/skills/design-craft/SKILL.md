---
name: design-craft
description: Design direction and review for websites, landing pages and web/app interfaces that must look and read as if a real product team made them, not an AI. Covers visual hierarchy, layout and composition, typography, color, motion, UX copy and marketing copy, accessibility and performance, Figma-to-code fidelity, and an anti-AI-slop audit with fixes. Use this skill whenever the user designs, builds, restyles, critiques or rewrites any web page, landing page, marketing site, dashboard, app screen, component, hero, pricing page, section copy, CTA or microcopy, and whenever they say things like "looks AI-generated", "generic", "make it feel premium / human / designed", "anti slop", "improve the hierarchy", "review my landing page", "rewrite this copy", even if they don't name design explicitly. Also use it before writing any frontend UI code, so the first draft is already good.
---

# Design Craft

A working method for producing interfaces and copy that feel intentional, specific and human. It exists because the default output of a language model is the statistical average of the web: centered hero, gradient blob, three equal feature cards, "Unlock your potential", fade-up on everything. Visitors now recognise that average instantly and read it as "nobody cared". The job of this skill is to replace averages with decisions.

The whole method rests on one idea: **every visual and verbal choice should be traceable to a reason that belongs to this product, this audience or this content.** If a choice would look the same on any other site, it is probably a default, and defaults are where slop lives.

## How to use this skill

Pick the mode that matches the request, then read only the references you need.

| Mode | When | Read |
|---|---|---|
| **Build** | New page, section, component or app screen | This file, then `references/layout-typography.md`, and `references/landing-pages.md` or `references/app-ui.md` |
| **Audit / de-slop** | "Review this", "it looks AI", "make it feel designed" | This file, `references/slop-catalog.md`, run `scripts/slop_scan.py` |
| **Copy** | Headlines, sections, CTAs, microcopy, translation | `references/copywriting.md` |
| **Figma to code** | Implementing a provided design | `references/figma-to-code.md` (fidelity beats taste here) |
| **Ship check** | Before calling any UI done | `references/a11y-performance.md` checklist |

Project rules win. If the repo has an `AGENTS.md`, `CLAUDE.md`, brand guide or design system, read it first: its tokens, fonts, colors and rules override the defaults below. This skill fills gaps; it doesn't overrule a team's decisions.

## Step 0: Understand before styling

Slop is mostly a symptom of designing without information. Before layout or copy, establish (from the repo, the brief, the existing site, or by asking once, briefly):

1. **What is it, in one plain sentence?** No adjectives. "Software studio that builds web and mobile products for logistics and property companies" beats "innovative digital partner".
2. **Who lands here, and what were they doing a minute ago?** A CTO comparing vendors, a parent on a phone, an operator mid-task in an app. This sets density, tone and what proof matters.
3. **What do they need to believe to take the next step?** That's the content plan.
4. **What real evidence exists?** Screenshots, named clients (with permission), numbers that can be checked, team, process artefacts, code, demos. List it. Design around it.
5. **What is the one action?** One primary CTA per view. Secondary actions exist but look secondary.
6. **Brand assets:** official logo, actual brand colors, existing type. Never redraw a logo or invent a mark.

If evidence is missing, design honest placeholders and say so (e.g. a clearly marked `[client screenshot]` frame), rather than filling with invented metrics, fake testimonials or stock imagery. Fabricated proof is the most damaging form of slop because it's also a trust problem.

## Core principles

### 1. Hierarchy is a ranking, not a decoration

Every screen has a reading order. Decide it explicitly: what is seen 1st, 2nd, 3rd, and what can be ignored. Then use **as few levers as possible** to express it: size, weight, color contrast, position, space. One strong lever beats four weak ones; when everything is bold, colored and boxed, nothing is.

- One dominant element per view. If two things compete, demote one.
- Space is the cheapest hierarchy tool. Group by proximity before adding borders, cards or backgrounds.
- Squint test: blur the screenshot. You should still see the main heading, the primary action and the grouping.
- Labels, eyebrows, badges and icons are seasoning. If every section has an eyebrow, an icon and a pill, drop most of them.

### 2. Composition should come from the content

Equal-width card grids appear because they need no thought. Real content is uneven: one project is the flagship, one service brings most revenue, one step takes longest. Let the layout show that.

- Vary section rhythm: a dense section, then an airy one; a full-bleed image, then a narrow text column; a dark band used once or twice, not alternating every section.
- Prefer asymmetric grids (7/5, 8/4, offset columns) and editorial pacing over centered stacks of identical blocks.
- Give the most important item more space, a different ratio or a unique treatment. Repetition is for genuinely equal items (a list of team members), not a default.
- Media ratios should vary with the content (a phone screenshot is tall, a dashboard is wide). Don't force everything into 16:9 cards with 24px radius.

### 3. Typography carries the brand

Most "premium" feel comes from type, not effects.

- Pick one family (or a deliberate pair) with character that fits the product, and use a clear scale with real contrast between levels (display headings 2.5–4× body size).
- Tight tracking and line-height on large headings, generous line-height (1.5–1.7) on body, 60–75 characters per line for reading text.
- **House minimums (override only if the project says otherwise):** no meaningful text below 16px at any breakpoint, including labels, metadata, footer links and form helper text; buttons and primary actions 18px, weight 700; main headings weight 700 unless an editorial display face is deliberately chosen.
- Mobile type is designed, not scaled down: check wrap points, widows and the size of the H1 on a 375px screen.

Details in `references/layout-typography.md`.

### 4. Color: brand first, then restraint

- Start from the real brand colors (sample them from the logo if there is no guide). Derive tints and shades from them; don't import unrelated purple-to-pink gradients.
- A typical healthy palette: one brand color, one deep neutral for text and dark sections, a warm or cool near-white background, a few greys, and semantic colors for states. Accent color appears where action or emphasis lives, not everywhere.
- Contrast: WCAG AA minimum (4.5:1 body, 3:1 large text and UI boundaries). Grey-on-grey "subtle" text is a common AI-era failure.

### 5. Motion explains, it doesn't decorate

Motion is justified when it shows hierarchy (what came first), causality (this button opened that panel), state (loading, saved) or product behavior (how the app actually works). Otherwise it is noise.

- Entrances: short, staggered, small distance (opacity plus 8–24px translate, optional slight blur), once per element. Not every element on the page.
- Parallax amplitude small (about ±20px). No constant floating, pulsing or spinning decoration.
- Continuous motion (tickers, marquees) only where it carries content, with a CSS baseline so it doesn't depend on JS, and a pause control.
- Everything non-essential stops under `prefers-reduced-motion: reduce`.
- Use the platform: CSS transitions, `requestAnimationFrame`, View Transitions. Add a library only when the interaction needs it.

### 6. Copy is design

Words are the largest element on most pages. Write them specifically, in the voice of the people behind the product, before styling. A layout can't rescue "We deliver innovative solutions that empower businesses".

- Every section answers a real visitor question (What is it? Is it for me? Can they actually do it? How does working together go? What do I do now?).
- Concrete nouns and verbs, real names, real numbers with sources, short sentences next to longer ones.
- Headlines state something a competitor couldn't sign. Test: replace the brand name with a competitor's. If the line still works, rewrite it.
- No em dashes in public copy unless the project allows them (they are a strong LLM tell); use commas, colons, periods or parentheses.
- The banned-phrase list and rewrite patterns are in `references/copywriting.md` and `references/slop-catalog.md`.

### 7. Build quality is part of the design

A beautiful page with layout shift, a 4MB hero video, invisible focus states or a menu that traps scroll is not finished. Semantic HTML, keyboard access, visible focus, real `<label>`s, explicit image dimensions, responsive images, no horizontal overflow at 320px, Core Web Vitals in the green. Checklist in `references/a11y-performance.md`.

## The anti-slop pass (run on every deliverable)

Before presenting any page, screen or copy, go through this quickly. The full catalog with fixes is in `references/slop-catalog.md`; this is the short version.

**Visual tells**
- Purple/blue/pink gradient backgrounds, glowing orbs, blurred blobs, mesh gradients unrelated to the brand
- Glassmorphism everywhere, especially behind text
- Three or four equal cards with icon + title + 2-line paragraph, repeated in several sections
- Gradient text on headings; emoji or generic line icons as section decoration
- Everything centered; every section the same height and padding
- Fake dashboards, charts with no axis meaning, numbers like "10x", "99.9%", "500+ clients" without a source
- Stock "code on screen" / handshake / abstract 3D imagery
- Pills and badges on every heading ("✨ New", "AI-powered")
- Uniform 16–24px rounded corners and soft shadows on every box

**Copy tells**
- "Unlock", "empower", "elevate", "seamless", "cutting-edge", "revolutionize", "next-level", "in today's fast-paced world", "whether you're X or Y", "not just X, it's Y", "we're passionate about"
- Triplets everywhere ("fast, secure and scalable"), rhetorical questions as headers, colon headlines ("Innovation: Redefined")
- Em dashes as the main punctuation
- Generic testimonials ("Working with them was a game-changer!" – John D., CEO)
- FAQ answers that restate the question

**Motion and interaction tells**
- Fade-up on every block, typewriter headlines, counting-up stats, cursor followers, tilt cards, constantly animated backgrounds
- Hover effects that move layout or scale cards for no reason

For each hit, don't just delete: replace it with something specific (a real screenshot, a real sentence, a layout that ranks content). Deleting slop without replacing it leaves a bland page, which is the other failure mode.

Run the scanner for the mechanical part:

```bash
python <skill-dir>/scripts/slop_scan.py <project-dir> [--lang en,ro] [--min-font 16]
```

It flags banned phrases (EN/RO), em dashes in user-facing strings, small font sizes, glow/blob/gradient-text CSS, missing reduced-motion handling and similar. It's a lint, not a judge: review each hit, some will be fine in context.

## Output formats

**When building:** briefly state the design decisions before or after the code (hierarchy, layout idea, type scale, what evidence each section uses, what motion exists and why). Keep it to a few lines; the work should speak.

**When auditing**, use this structure:

```
# Design audit: <page or product>

## Verdict
2–3 sentences: does it feel designed for this product, and the single biggest problem.

## What already works (keep)
- ...

## Issues, by impact
### 1. <issue name>  [Hierarchy | Layout | Type | Color | Motion | Copy | Proof | A11y | Perf]
Where: <file:line or section>
Why it reads as generic / what it costs the visitor: ...
Fix: <specific change, with replacement copy or CSS where useful>

## Copy rewrites
| Location | Current | Proposed | Why |

## Scanner output (triaged)
Real issues vs. false positives.

## Order of work
Numbered, highest leverage first.
```

Rank by visitor impact, not by how easy the fix is. A wrong headline matters more than a 2px radius.

## When the user's request conflicts with this skill

The user decides. If they ask for a gradient hero or a centered layout, build it well, and mention the tradeoff once if it's significant. Taste guidance is advice; the user's brand and explicit choices are requirements.
