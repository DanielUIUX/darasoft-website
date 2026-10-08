# Darasoft V2 Project Rules

## Hard scope boundary
This repository is ONLY for the Darasoft corporate/marketing website V2.

NEVER modify, copy into, or push changes to:
- Velora repositories or deployments
- `DaraSoft-Projects/darasoft-transport`
- any existing production Darasoft WordPress installation

## Workflow
- Work only inside the dedicated `darasoft-v2` repository.
- English is the default public language with clean unprefixed URLs.
- Romanian uses `/ro`; other locales can be added later.
- Mobile-first and accessible UI.
- No purchased templates or generic agency theme sections.
- Keep performance and Core Web Vitals as release criteria.
- Deploy only as a Vercel Preview until an explicit production switch is approved.

## Brand direction
- Darasoft is positioned as a software / product engineering company, not a generic creative agency.
- Preserve the Darasoft blue identity while using a new design system and typography.
- Use real product/case-study evidence wherever possible.

## Human-made design standard
The site must feel intentionally designed by a real product/design team, not assembled from AI-generated agency patterns.

- Public-facing brand copy always uses `Darasoft`, with a lowercase `s`. Repository names and technical identifiers keep their exact existing spelling.
- Do not use em dashes (`—`) in public-facing copy. Write with natural sentences, commas, colons or parentheses instead.

- Use the official Darasoft logo asset; never invent or redraw a substitute mark.
- Core brand colors are taken from the actual logo: Darasoft Blue `#004AAD` and Darasoft Navy `#04234F`. Supporting tints may be derived from these, but avoid unrelated neon gradients.
- Prefer editorial/asymmetric composition over repeated equal-size card grids.
- Use real Darasoft projects, product screenshots, client context, team/process evidence and verifiable outcomes wherever possible.
- Do not fabricate client names, metrics, testimonials, product statistics or awards for visual filler.
- Avoid AI-site clichés: excessive glassmorphism, random glowing orbs, generic 3D blobs, identical feature cards, fake charts with unexplained numbers, stock-code imagery, repetitive icon + title + paragraph blocks, and empty buzzwords.
- Keep motion subtle and purposeful. Animation should explain hierarchy or product behavior, not decorate every section.
- Copy must sound specific and conversational. Avoid formulaic phrases such as “revolutionize your business”, “unlock your potential”, “cutting-edge solutions”, or generic claims without evidence.
- Preserve small intentional irregularities in layout and pacing: different section rhythms, varied media ratios, project-specific treatments and natural line lengths.
- Every homepage section must answer a real visitor question: what Darasoft builds, who it is for, proof of capability, how the team works, and what to do next.
- English copy is written natively first; Romanian is adapted naturally rather than translated word-for-word.

## Service coverage
The redesign may reorganize the information architecture, but it must not silently remove Darasoft capabilities already communicated publicly. The website should preserve and clearly cover:
- Web Development
- Mobile App Development
- UI / UX Design
- Quality Assurance & Testing
- AI & Machine Learning
- DevOps & Cloud Infrastructure
- Integrations & Automation
- Technology Consulting
- Maintenance & Support

## Typography accessibility rule — locked
- No meaningful visible text may render below 16px on any breakpoint.
- Body copy, navigation links, footer links, metadata, tags and labels: minimum 16px.
- Primary/secondary action text and button text: 18px, font-weight 700.
- Main headings use strong/bold weight (700) unless a deliberately editorial display treatment is approved.
- Mobile typography must never be a scaled-down desktop afterthought; readability takes priority over fitting more content above the fold.

## Homepage interaction rules
- The Check8ge partnership is a real public partnership and may be presented as strategic collaboration around digital solutions / smart compliance; do not invent joint client work, certifications or outcomes.
- Homepage motion must stay subtle: reveal-on-scroll, slow editorial movement, restrained ticker/scanner effects. No constant decorative motion in every section.
- All motion must respect `prefers-reduced-motion`.
- Contact form fields and status text follow the 16px minimum; submit actions remain 18px / 700.

## 2026/2027 visual refinement rule
The approved homepage direction is light/editorial with brand-specific technical details, not a generic SaaS landing page. Future work should preserve:
- large editorial typography and asymmetric section pacing;
- the Darasoft signal/circuit visual language derived from the logo rather than random neon decoration;
- strong light/dark contrast transitions used sparingly;
- project-specific visual treatments in Selected Work;
- motion tied to hierarchy, scroll or interaction rather than constant ambient animation;
- sticky/glass navigation only when contrast and logo legibility remain excellent;
- the 16px minimum text rule and 18px bold action rule on every breakpoint.

## Motion rules — Checkpoint 09
- Homepage should feel fluid, not busy.
- Capability/service ribbons must move continuously with seamless looping.
- Use requestAnimationFrame-based ticker motion for smooth, refresh-rate-independent movement.
- Section entrances use staggered opacity/translate/blur, never abrupt pop-ins.
- Parallax amplitude must stay subtle (roughly +/- 18–24px).
- Never reduce meaningful text below 16px to make motion/layout fit.
- All non-essential motion must disable under prefers-reduced-motion.

## Multipage architecture — Checkpoint 10
Darasoft V2 is NOT a one-page landing page. Homepage sections may summarize capabilities, proof, process and contact, but navigation must lead to dedicated pages.

Primary public information architecture:
- Home
- Services
- Solutions
- Work / Case Studies
- About
- Contact
- localized equivalents under the locale architecture

Process may remain a homepage section rather than a primary route unless future content justifies a dedicated page.

## Motion implementation — Checkpoint 10
- Continuous marquee/rail motion must have a CSS-native baseline so it remains smooth on desktop and does not depend solely on JavaScript execution.
- JavaScript may enhance parallax, progress and pointer interactions, but critical visible motion should not disappear if an enhancement does not execute.
- Desktop receives the same level of motion polish as mobile; never treat desktop as a static fallback.
- Full-screen mobile navigation uses staged motion, clear hierarchy and body scroll lock; do not revert to a small dropdown box below the header.
- Footer logo must remain the official white-on-dark asset at native aspect ratio and should not dominate or become visually distorted.
