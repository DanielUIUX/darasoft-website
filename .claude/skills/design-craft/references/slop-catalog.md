# AI Slop Catalog

What "AI-looking" means in practice, why each pattern reads as generic, and what to put in its place. Use it in audits: name the pattern, point to where it appears, propose the specific replacement.

The general rule: a pattern is slop when it was chosen because it is common, not because this content needed it. The same pattern can be fine when it is earned (a gradient that is literally the brand, three cards for three genuinely equal plans).

## Contents
1. Visual and layout
2. Imagery and proof
3. Typography
4. Color and effects
5. Motion and interaction
6. Copy (EN)
7. Copy (RO)
8. Structure and information architecture
9. Code-level tells
10. Replacement playbook

---

## 1. Visual and layout

| Pattern | Why it reads as generic | Replace with |
|---|---|---|
| Centered hero: eyebrow pill, 2-line headline, subline, two buttons, product mock floating on gradient | The single most reproduced template since 2021 | Left-aligned or asymmetric hero that leads with the specific claim and a real artefact (actual product screen, real project, team photo, live demo); one primary CTA |
| Feature grid of 3/4/6 equal cards, each icon + title + 2 lines | Shows no ranking; reader can't tell what matters | Ranked layout: one lead item large with real visual, others as a compact list; or a table; or a sequence that shows how things connect |
| Same section template repeated (heading, subline, grid) down the page | Monotone rhythm, nothing is emphasised | Vary density, width and media: full-bleed, narrow column, split, list, single big quote |
| Bento grid with arbitrary tile sizes | Size variation that doesn't map to importance | Size only by importance or by media shape |
| Every container a rounded card with soft shadow | Boxes add visual noise and flatten hierarchy | Use spacing and alignment for grouping; reserve cards for things that are actually objects (a project, a plan, a draggable item) |
| Alternating dark/light every section | Mechanical, loses the power of contrast | One or two deliberate contrast moments (proof section, final CTA, footer) |
| Logo cloud of greyscale "trusted by" logos | Often unverifiable; reads as filler | Only real, permitted client logos; better, 2–3 named projects with context |
| Stats band "10x faster · 99.9% uptime · 500+ clients" | Unsourced numbers are assumed fake | Fewer numbers, each with context and source ("Cut dispatch time from 40 to 12 minutes for X, measured over 3 months") or remove |
| Testimonial carousel with avatar, 5 stars, vague praise | Indistinguishable from fabricated | Real quote naming a specific result, with full name, role, company and photo (with permission); or a case study excerpt |
| Pricing with "Most popular" glow card in the middle | Fine when true; slop when default | Recommend based on audience, explain differences in plain words |

## 2. Imagery and proof

- **Stock tells:** handshake, people pointing at laptops, code on a monitor, abstract network globes, 3D isometric servers, robot hands, glowing brains for "AI". Replace with: product screenshots (cropped to the interesting part, annotated), photos of the real team and workspace, diagrams of the real architecture or process, short screen recordings.
- **Fake UI mockups:** dashboards with lorem charts, random KPIs, "Revenue +24%". If you show UI, show the product's actual screens or a clearly labelled concept.
- **AI-generated illustration** with inconsistent detail, melted text, plastic lighting. Either commission/choose a consistent style or use none.
- **Icons as content:** an icon per paragraph does not explain anything. Use icons only where they aid scanning in UI (navigation, actions, status).
- **Fabrication:** client names, metrics, awards, certifications, testimonials, partner claims that can't be verified. Never invent them; mark gaps as placeholders and tell the user.

## 3. Typography

- Default Inter/system at every size with weight 400–600 and no real scale contrast. Fix: decide a scale, push display sizes, tighten heading tracking, use weight intentionally.
- Gradient-filled headings. Fix: solid color; emphasise with weight, size, or a single underlined/colored word if needed.
- ALL-CAPS tiny eyebrow above every heading. Fix: use eyebrows rarely, where they add navigation value (section index, category).
- Small grey body text (14px, #888 on white). Fix: 16px+ body, AA contrast.
- Headline split into two colors ("Build **faster**"). Usually filler; keep only if the colored word carries meaning.

## 4. Color and effects

- Purple/indigo/violet gradients, neon cyan accents, aurora/mesh backgrounds when the brand isn't purple.
- Glowing orbs and blurred blobs behind content (`filter: blur(100px)` circles).
- Glassmorphism panels (`backdrop-filter: blur`) over busy backgrounds, especially with text on them.
- Glow shadows (`box-shadow: 0 0 40px <brand color>`), animated gradient borders.
- Dark mode by default for B2B to look "techy".

Fix: brand color + neutrals, flat surfaces, structural lines (rules, grids, dividers) drawn from the brand's own visual language. Effects only where they explain depth (a menu above content).

## 5. Motion and interaction

| Slop | Better |
|---|---|
| Fade-up on every element, same duration | Animate section entrances and key items only, short stagger, once |
| Typewriter / rotating word headline | Static, clear headline |
| Count-up numbers | Static numbers (and real ones) |
| Floating, bobbing, rotating decorative shapes | No ambient motion, or one purposeful element that reacts to scroll/pointer |
| Cursor follower, magnetic buttons, 3D tilt cards | Clear hover/focus states: color, underline, small arrow movement |
| Scroll-jacking, pinned sections that trap the user | Native scroll; pin only to show a real sequence, briefly |
| Page-load splash/preloader | Fast first paint |
| Motion ignoring reduced-motion | `@media (prefers-reduced-motion: reduce)` disables non-essential motion |

## 6. Copy (English)

Words and phrases to remove or rewrite (case-insensitive):

unlock, unleash, empower, elevate, supercharge, revolutionize, transform your business, reimagine, redefine, game-changer, next-level, cutting-edge, state-of-the-art, best-in-class, world-class, seamless, seamlessly, effortless, robust, holistic, synergy, leverage (as a verb for "use"), harness the power, journey, tailored solutions, innovative solutions, digital transformation (as filler), in today's fast-paced / digital world, ever-evolving landscape, navigate the complexities, at the intersection of, we're passionate about, look no further, take it to the next level, the future of X is here, built for the modern X, your trusted partner, one-stop shop, delve, dive into, it's not just X, it's Y, whether you're a X or a Y, from X to Y (as a vague range), and so much more.

Structural tells:
- Triplets of adjectives or benefits in every sentence.
- Rhetorical question headlines ("Ready to scale?").
- Colon headlines ("Speed: Reimagined").
- Every paragraph the same length; every bullet starting with a bolded two-word label followed by a colon.
- Em dashes used as the main connector.
- Sentences that could appear on any competitor's site.
- CTA labels "Get started", "Learn more" everywhere. Name the action: "Book a 30-minute call", "See the Fleet case study", "Send project details".

## 7. Copy (Romanian)

Fraze tipice de evitat sau rescris: soluții inovatoare, soluții personalizate (fără să spui ce), transformare digitală (ca umplutură), partenerul tău de încredere, la cel mai înalt nivel, de ultimă generație, experiență de neegalat, duce afacerea ta la nivelul următor, în era digitală, într-o lume în continuă schimbare, pasionați de, sinergie, optimizăm procesele (fără să spui care), oferim servicii de calitate, echipă dinamică și tânără, suntem alături de tine la fiecare pas, descoperă, deblochează potențialul.

Romanian-specific tells:
- Literal calques from English ("a livra valoare", "a face sens", "la finalul zilei", "a aplica pentru").
- Excessive capitalisation of every word in headings (Romanian uses sentence case).
- Wrong diacritics (ş/ţ with cedilla instead of ș/ț with comma) or missing diacritics.
- Formal/informal mix (tu and dumneavoastră on the same page). Pick one; for most modern B2B, "tu" or impersonal phrasing works.
- Ghilimele englezești ("...") instead of „...”.

Adapt, don't translate: Romanian sentences are naturally longer; let them be, and cut repetition instead of forcing English rhythm.

## 8. Structure and information architecture

- One-page site with anchor nav when the content deserves pages (services, cases, about).
- Sections whose only purpose is "we need a section here" (Why choose us, Our values with 6 icons).
- FAQ stuffed for SEO with questions nobody asks.
- Footer with a newsletter box nobody will fill and social icons to empty profiles.

Test each section: which visitor question does it answer, and what evidence does it use? If neither, cut or merge.

## 9. Code-level tells (frontend)

- Tailwind class soup copied from component galleries: `bg-gradient-to-r from-purple-500 to-pink-500`, `backdrop-blur-xl`, `shadow-2xl`, `rounded-3xl` on everything.
- `animate-pulse`/`animate-bounce` used decoratively.
- Hardcoded hex values scattered in components instead of tokens.
- `text-xs`/`text-sm` (12/14px) for meaningful text.
- Divs as buttons; icon-only buttons without `aria-label`.
- Animation libraries loaded for a single fade.
- Lorem ipsum or placeholder testimonials left in production.

## 10. Replacement playbook

When you remove slop, put something real in its place. Typical swaps:

| Instead of | Use |
|---|---|
| Hero blob/gradient | Real product UI, project photo, a strong typographic statement, or a brand-derived graphic system (lines, grid, signal motif from the logo) |
| Feature card grid | Numbered list with short specific descriptions; a comparison table; one deep feature with screenshot + two minor ones as text |
| "Trusted by" wall | 2–3 case studies: client, problem, what was built, what changed, link |
| Stats band | One verifiable number in context inside a case study |
| Generic testimonial | Specific quote with named person, or remove |
| "Our process" 4 circles with icons | The actual steps with durations, deliverables and who is involved |
| "Why choose us" | Concrete differences: team size, stack, timezone, how communication works, what you don't do |
| Final CTA "Ready to transform your business?" | "Tell us what needs to work better. We reply within one working day." + form or booking link |
