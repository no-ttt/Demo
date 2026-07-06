# Cirrus — Next.js source export

This is a standalone Next.js (App Router) project generated from the Cirrus
design system prototype. It is **not** wired to the design-system project's
compiler — it's a plain npm app you can run, edit, and deploy on its own.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` + `npm run start` runs it
in production mode; deploy anywhere that supports Next.js (Vercel, etc).

## Structure

- `src/app/` — Next.js App Router routes. `layout.jsx` is the root layout
  (loads global CSS + the Lucide icon CDN scripts). `page.jsx` is the
  marketing homepage. `login/`, `signup/`, `forgot-password/`, `verify/`,
  `reset-sent/`, `welcome/` are the real, deep-linkable auth routes.
- `src/tokens/` — design tokens as CSS custom properties (colors, type,
  spacing, effects, fonts). `src/styles.css` just `@import`s all of them.
- `src/components/` — the reusable UI primitives (Button, Card, Input,
  Dialog, Tabs, …), plain React components styled via the CSS variables.
- `src/sections/marketing/` — the B2B homepage sections (Nav, Hero, Stats,
  Features, HowItWorks, Pricing, FAQ, Quote, FinalCTA, Footer).
- `src/sections/checkout/CheckoutModal.jsx` — the mock credit-card checkout
  flow (card validation, 統編/發票載具 input, loading, success w/ mock
  綠界電子發票 invoice number).
- `src/sections/auth/AuthFlow.jsx` — client component shared by all auth
  routes; navigates between login/signup/forgot/verify/welcome via
  `next/navigation`'s `useRouter` instead of local state.

## Notes

- Icons load from the Lucide CDN (`<script>` in `index.html`) and are
  hydrated via `window.lucide.createIcons()` — see
  `src/hooks/useRevealAndIcons.js`. Swap to the `lucide-react` npm package
  if you'd rather not depend on the CDN.
- No brand font files were supplied to the design system, so
  `src/tokens/fonts.css` currently loads Google Fonts substitutes (Space
  Grotesk / Inter / Noto Sans TC / JetBrains Mono). Replace with real brand
  fonts when available.
- This checkout is a **mock** — there is no real payment gateway or
  ECPay integration; `CheckoutModal` simulates the request with
  `setTimeout` and a randomly generated invoice number.
