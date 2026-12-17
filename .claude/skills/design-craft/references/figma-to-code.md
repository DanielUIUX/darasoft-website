# Figma to Code: Fidelity Rules

When a design is provided, the job is to match it, not to improve it silently. Taste suggestions go to the user as notes; the build matches the file.

## Workflow

1. Get file structure (pages, frames, sections with node IDs). Record the file key and every section's node ID in a site map so each build step can fetch live data.
2. For each section: fetch design context (exact text, colors, type, spacing, layout) and a screenshot. Build from those, never from memory or a summary.
3. Extract tokens from the first page / styles: colors, type (family, weight, size, line-height, letter-spacing), spacing scale, radii, shadows, frame width. Put them in global tokens.
4. Download all images; verify real file type (`file <path>`) and size (content rasters under ~5KB are likely broken exports or vector placeholders). Rename to match content type. Track them in a manifest; report any failure immediately with the affected component.
5. Build atoms → molecules → organisms → pages. Include responsive styles in each component as you build it.
6. QA each section against its screenshot before moving on.

## Fidelity rules

- **Exact text**, character for character. No paraphrasing or "improving" copy during implementation. (Copy improvements are proposed separately.)
- **No invented features**: no animations, hover effects, parallax, overlays, gradients or extra decorative elements that aren't in the design or requested.
- **Layout from the screenshot**: column count, direction, alignment, order.
- **Typography exact**: never assume headings are bold; set `font-weight` explicitly from the design.
- **Colors exact**, mapped to tokens; no hardcoded hex in components.
- **Image treatments exact**: aspect ratio, crop, radius, overlaps. Don't add card wrappers or backgrounds behind logos/SVGs; if an SVG looks invisible, the cause is usually an invented container background, not the SVG fill.
- **Units**: see the fluid em system in `layout-typography.md` (unitless line-height, px letter-spacing).

## QA checklist per section

- [ ] Background full width, content constrained and padded
- [ ] Text matches the design exactly
- [ ] Spacing, type, colors, radii, shadows match
- [ ] Layout structure and order match the screenshot
- [ ] Every image exists, renders, has correct type, alt, width and height
- [ ] No elements, effects or motion that aren't in the design
- [ ] Responsive styles exist for tablet and mobile; no overflow at 320px
- [ ] Build passes

## When the design itself contains slop

If the provided design has accessibility failures (e.g., 12px grey text) or obvious slop, build it faithfully unless the project rules override, and list the issues for the user with suggested fixes. Project-level hard rules (like a 16px minimum) beat the design file; note where you applied them.
