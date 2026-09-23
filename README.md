# DaraSoft V2

Next.js 16.3.6 App Router, React 19.3, TypeScript and custom CSS.
This checkpoint implements the approved **English homepage only**.

## Development

Requires Node.js >=20.9 (verified locally with Node.js 24).

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`.

```sh
npm run build
npm run lint
npm start
```

## Structure

- src/app: root layout, homepage composition and CSS migrated from preview.html.
- src/components/home: reusable sections, ticker, fullscreen navigation, motion and contact form. Static sections remain Server Components.
- src/lib/home.ts: all nine existing service capabilities.
- src/lib/i18n.ts: extensible locale convention; English unprefixed, Romanian /ro. Locale pages are deferred.
- public/brand: unchanged official logos rendered through next/image.
- reference: exact copies of all seven HTML prototypes, SHA-256 checksums and the previous README. Original root HTML files are untouched.

## Fidelity and accessibility

The approved section order, copy, editorial layouts, project treatments and CSS motion are retained. Corrections apply brand Navy #04234F, 700-weight headings, 18px/700 actions, keyboard focus and small-screen layout fixes. Unverified property mockup counts use dashes without changing the composition.

The fullscreen menu includes focus containment, Escape, focus restoration, background isolation and body scroll lock. Rails have a CSS baseline and refresh-rate-independent requestAnimationFrame enhancement. Reduced motion stops non-essential animation; the footer also offers a pause control. System fonts preserve the reference's actual stack without remote font requests.

## Deferred / release blockers

- Intended destinations /services, /solutions, /work, /about, /contact and /ro are not implemented in this checkpoint and return the default 404. Their HTML shells remain references.
- The homepage form validates input and prepares a mailto draft. Nothing is sent or stored by the application. Visitors review and send through their email app; direct backend delivery remains deferred.
- Preview metadata uses noindex, nofollow. Set NEXT_PUBLIC_SITE_URL only once an origin is approved. Canonical metadata is conditional; sitemap, hreflang and production indexing await the route/content launch checkpoint.
- Real case-study screenshots and claims need verification before publication. Local responsive checks do not establish field Core Web Vitals.
- The folder was not initialized as a Git repository. No remote was created.

## Scope

Work exclusively in darasoft-v2. Never edit or push to Velora, DaraSoft-Projects/darasoft-transport or the existing DaraSoft WordPress site. No deployment or domain connection has been made. Deployment must remain Vercel Preview until a production switch is explicitly approved.
