# Darasoft V2

Next.js 16.3.6 App Router, React 19.3, TypeScript and custom CSS.
The approved multi-page website supports English and Romanian through shared page components.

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
- src/lib/i18n.ts: shared EN/RO dictionaries and route helpers; English unprefixed, Romanian under /ro.
- public/brand: unchanged official logos rendered through next/image.
- reference: exact copies of all seven HTML prototypes, SHA-256 checksums and the previous README. Original root HTML files are untouched.

## Fidelity and accessibility

The approved section order, copy, editorial layouts, project treatments and CSS motion are retained. Corrections apply brand Navy #04234F, 700-weight headings, 18px/700 actions, keyboard focus and small-screen layout fixes. Unverified property mockup counts use dashes without changing the composition.

The fullscreen menu includes focus containment, Escape, focus restoration, background isolation and body scroll lock. Rails have a CSS baseline and refresh-rate-independent requestAnimationFrame enhancement. Reduced motion stops non-essential animation; the footer also offers a pause control. System fonts preserve the reference's actual stack without remote font requests.

## Deferred / release blockers

- Home, Services, Solutions, Work, About, Contact and project case studies are available in English and Romanian.
- Contact delivery is implemented via server-side Resend HTTP API. A verified sender and API key must be configured before sending; otherwise visitors receive an honest error with the direct email fallback.
- Preview metadata retains noindex, nofollow. Localized canonical and hreflang links use the configured preview/local origin. Sitemap and production indexing remain deferred.
- Real case-study screenshots and claims need verification before publication. Local responsive checks do not establish field Core Web Vitals.
- The folder was not initialized as a Git repository. No remote was created.

## Scope

Work exclusively in darasoft-v2. Never edit or push to Velora, DaraSoft-Projects/darasoft-transport or the existing Darasoft WordPress site. No deployment or domain connection has been made. Deployment must remain Vercel Preview until a production switch is explicitly approved.

## Contact delivery

Homepage and `/contact` reuse `Contact` and `ContactForm`, including the Homepage card styles and reveal system. Both submit to `POST /api/contact`.

Configure server-only variables in `.env.local` for development or in the preview deployment environment:

- `RESEND_API_KEY`: a Resend API key with email sending permission.
- `CONTACT_TO_EMAIL`: recipient, defaults to `contact@dara-soft.com`.
- `CONTACT_FROM_EMAIL`: a sender verified with Resend, for example `Darasoft Website <website@dara-soft.com>` after verification. No sender is assumed.

Restart the server after changing environment variables. Never prefix these variables with `NEXT_PUBLIC_` or commit credentials. No Resend package is required: delivery uses server-side HTTP fetch with a timeout.

The endpoint validates input and body size, rejects a filled honeypot and sends escaped HTML plus plain text with the visitor's email as Reply-To. Missing configuration returns a generic error, never success. The UI confirms only after Resend accepts the request and returns an email ID; this does not prove inbox delivery. No enquiry is stored by this application. Verify actual delivery with the configured sender before production use.

## English and Romanian

English routes remain unprefixed. Romanian pages live under `/ro`, with the same service and project slugs. The six page compositions live in `src/components/screens`; both route groups reuse them and the existing Homepage/work components.

- `src/lib/i18n.ts` owns supported locales, translation lookup and locale-safe links. `src/lib/translations.ts` loads the typed content dictionaries on the server. English source messages are dictionary keys; English text is returned unchanged.
- `src/lib/locales/en.json` and `ro.json` centralize content. Keep their keys aligned when adding copy. Brand names and established technical terms stay unchanged.
- Server components receive a locale; interactive components read the same value through `LocaleProvider`. Only the 64 interactive UI messages listed in `src/lib/locales/client-keys.ts` are serialized to the browser. Full page dictionaries stay server-side. There is no translation dependency and no DOM text replacement.
- Separate root layouts reuse `Document` so the initial HTML has the correct `lang` attribute. Switching languages can perform a full navigation across these roots; the current page and case-study slug are preserved.
- `LanguageSwitcher` is shared by desktop navigation, the fullscreen mobile menu and the footer. All internal navigation remains in the active language.
- `src/lib/metadata.ts` defines localized titles/descriptions, canonical URLs and `en`, `ro`, `x-default` alternates. `NEXT_PUBLIC_SITE_URL` is preferred as the origin; Vercel Preview uses `VERCEL_URL`, and local development uses `http://localhost:3000`. Preview noindex remains enabled.
- Both forms post the same field names and project-type values to `/api/contact`. Labels, validation and submission states are localized; there is only one server endpoint.

To add a locale, extend the locale registry and dictionary map, provide the same translation keys, and add its Open Graph language code. The localized route group reuses the existing page compositions and generates paths from `publicPaths`.
