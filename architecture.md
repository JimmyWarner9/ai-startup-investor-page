# Architecture

## Build Shape

Content-led site

## Stack Decision

- Vite
- React
- Plain CSS (no Tailwind)
- No backend, auth, database, payments, or live API

## Structure Overview

Single-page React app with four vertical sections:
1. Hero — founder name + short bio
2. Deck — primary action button linking to pitch deck
3. Contact — email + optional Calendly link
4. Footer — minimal (copyright + LinkedIn link)

No routing, no client-side state beyond optional scroll interactions.

## Component Map

- `App` — root, renders sections in order
- `Header` — optional sticky top bar (name/logo)
- `Hero` — founder name, bio line
- `DeckSection` — "View Deck" CTA button (external link)
- `ContactSection` — email link, Calendly link/button
- `Footer` — copyright, LinkedIn link

## Data / State Model

No persistent state. Content is static or passed via props.
Optional: smooth-scroll anchor links.

## Storage Logic

None (content-led site). No localStorage.

## User Flow

1. Page loads → Hero visible
2. User scrolls → Deck section → clicks "View Deck" → opens external URL in new tab
3. User scrolls → Contact section → clicks email or Calendly → opens mailto: or Calendly
4. Footer always visible at bottom

## File Expectations

```
src/
  components/
    Header.jsx
    Hero.jsx
    DeckSection.jsx
    ContactSection.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
  App.css (optional, per-component styles)
index.html
vite.config.js
package.json
```

## Constraints

- Single page, no routing
- Mobile-first responsive
- External links open in new tab with `rel="noopener noreferrer"`
- No form submission (mailto: and external links only)
- Deck URL, email, Calendly URL configurable via constants or props

## Technical Non-Goals

- No authentication
- No dashboard
- No backend/API
- No database
- No payments
- No analytics
- No multi-page routing
- No Tailwind

## Verification Notes

- `npm run dev` serves locally
- `npm run build` produces `dist/`
- Deploy `dist/` to Vercel
- Test: mobile viewport, desktop viewport, all links open correctly, page loads fast