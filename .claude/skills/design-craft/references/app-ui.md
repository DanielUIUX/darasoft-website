# Web and App Interface Design

Product UI is judged on how fast and safely people get work done, not on how it looks in a screenshot. Density, clarity and states matter more than decoration.

## Contents
1. Principles
2. Layout and navigation
3. Components and states
4. Forms
5. Data: tables, lists, dashboards
6. Feedback, loading, errors, empty states
7. Mobile app specifics
8. Review checklist

---

## 1. Principles

- **Task first.** For each screen write: who uses it, the main task, the frequent secondary tasks. The main task gets the primary position and the only primary button.
- **Information density fits the user.** Operators who use the tool all day need dense, scannable screens; occasional users need more guidance and space.
- **Consistency beats novelty.** Same action, same place, same label, same component across the product.
- **Visible system status.** The user should always know what's happening, what's saved, and what will happen if they click.
- **Prevent errors, then make recovery easy** (undo over confirm dialogs where possible).

## 2. Layout and navigation

- Common shells: sidebar + content for complex products; top nav for few sections; bottom tab bar on mobile apps (3–5 tabs).
- Page header: title (what this is), key metadata, primary action on the right, secondary actions grouped in a menu.
- Keep a predictable content width; tables may go full width, forms shouldn't (max ~640px).
- Breadcrumbs for deep hierarchies; back navigation that preserves filters and scroll.
- Use a 4/8px spacing grid and a tighter type scale than marketing pages (ratio ~1.2). Keep the 16px minimum for meaningful text unless the project explicitly allows smaller in dense data views, and then never below 14px.

## 3. Components and states

Every interactive component needs designed states: default, hover, focus-visible, active/pressed, disabled (with reason when possible), loading, selected, error. Missing states are the main sign of an unfinished UI.

- Buttons: one primary per area; secondary and tertiary visually quieter; destructive in danger color only at the moment of destruction.
- Icons: always with a label, or with `aria-label` + tooltip when space is tight. Use one icon set, one stroke width.
- Modals for focused, short tasks only; drawers/side panels for viewing details without losing context; full pages for complex editing.
- Toasts for confirmations that need no action; inline messages for anything the user must read or fix.

## 4. Forms

- Single column, labels above fields, logical grouping with section headings.
- Mark optional fields rather than required ones when most are required.
- Right input type (`email`, `tel`, `number`, date pickers) and `autocomplete` attributes.
- Validate on blur and on submit, not on every keystroke; show the error under the field with how to fix it; keep the user's input.
- Disable submit only while submitting; show progress; prevent double submission.
- Long forms: steps with progress, save drafts.

## 5. Data: tables, lists, dashboards

- Tables: left-align text, right-align numbers, tabular numerals, sticky header, sortable columns where useful, row actions at the end, bulk actions on selection, column density options for power users.
- Filters visible and resettable; show the active filter state and result count.
- Dashboards: start from decisions ("Which orders are late?") not from available metrics. Each chart has a title stating what it shows, units, time range, and a comparison that gives meaning (vs last period, vs target). No decorative charts.
- Use color for status meaningfully and redundantly (color + text/icon), never as the only signal.

## 6. Feedback, loading, errors, empty states

- Loading: skeletons that match the final layout for content; spinners only for short actions; optimistic updates where safe.
- Errors: say what happened, why if known, and what to do. Offer retry. Never show raw error codes alone.
- Empty states: explain what goes here, why it's empty, and give the one action to fill it. First-run empty states can teach.
- Success: confirm with specifics ("Invoice #2041 sent to ana@client.ro").

## 7. Mobile app specifics

- Thumb zone: primary actions reachable at the bottom; avoid top-corner primary actions.
- Respect platform conventions (iOS/Android navigation, gestures, system fonts or a well-chosen brand face).
- Touch targets ≥44×44pt; spacing between targets.
- Handle offline and slow network states explicitly.
- Support dynamic type / text scaling without breaking layouts.

## 8. Review checklist

- [ ] Main task obvious within 3 seconds on each screen
- [ ] One primary action per area
- [ ] All component states designed (including focus, loading, error, empty, disabled)
- [ ] Copy uses the domain's vocabulary consistently
- [ ] Keyboard path works end to end; focus is visible and moves logically after modals/navigation
- [ ] Color never the only signal
- [ ] Works at 320px wide and at 200% zoom
- [ ] No decorative motion; transitions under ~250ms for UI feedback
