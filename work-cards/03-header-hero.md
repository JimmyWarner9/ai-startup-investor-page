# Work Card 03 — Header & Hero

## Goal

Build `Header` and `Hero` components with founder name and bio per `design.md`.

## Inputs

- `design.md` Hero specs: name 32px/48px weight 600, bio 18px/20px weight 400
- `architecture.md` component map
- Constants: founder name "Muhammad Hakimi", bio line (to be provided)

## Files likely touched

```
src/components/Header.jsx
src/components/Hero.jsx
src/App.jsx
src/constants.js (new)
```

## Instructions for the coding agent

1. Create `src/constants.js` exporting:
   ```js
   export const FOUNDER_NAME = "Muhammad Hakimi";
   export const FOUNDER_BIO = "AI researcher turned founder. Building the future of [your one-liner here].";
   export const DECK_URL = "https://example.com/deck"; // placeholder
   export const CONTACT_EMAIL = "founder@example.com"; // placeholder
   export const CALENDLY_URL = "https://calendly.com/your-link"; // placeholder
   export const LINKEDIN_URL = "https://www.linkedin.com/in/muhammad-hakimi-b7a906297/";
   export const VIDEO_POSTER = "/video-poster.jpg"; // placeholder
   export const VIDEO_URL = "https://example.com/video.mp4"; // placeholder
   ```
2. Create `src/components/Header.jsx` — minimal, optional sticky top bar with name/logo left, empty right (for future). Semantic `<header>`.
3. Create `src/components/Hero.jsx` — semantic `<section aria-labelledby="hero-heading">`:
   - `<h1 id="hero-heading">{FOUNDER_NAME}</h1>`
   - `<p>{FOUNDER_BIO}</p>`
   - Styles via CSS modules or `App.css` using custom properties
   - Mobile: name 32px, bio 18px; Desktop: name 48px, bio 20px
   - Centered text, max-width container
4. Update `src/App.jsx` to import and render `<Header />` and `<Hero />` in order
5. Add component-scoped styles in `src/App.css` or CSS modules using custom properties only
6. Run `npm run dev` and verify

## What not to do

- Do not hardcode colors, fonts, spacing — use CSS custom properties
- Do not add the video, deck, or contact sections yet
- Do not use inline styles

## Done when

- Header and Hero render with correct content
- Typography matches `design.md` scale exactly
- Centered, max-width container, proper heading hierarchy
- No console errors

## Verification steps

- [ ] `FOUNDER_NAME` and `FOUNDER_BIO` display correctly
- [ ] `<h1>` is the first heading on page
- [ ] Font sizes: 32px/48px name, 18px/20px bio (check DevTools computed)
- [ ] Font weights: 600 name, 400 bio
- [ ] Line heights: 1.1 name, 1.5 bio
- [ ] Centered, max-width 720px, horizontal padding 24px/40px
- [ ] No layout shift on load

Design check: Hero follows `design.md` mood, spacing, typography feel, mobile rules — first screen fits on 375×667 viewport.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Mobile viewport (375px): Hero name + bio visible without scroll
- [ ] Desktop viewport (1280px): Hero centered, large type
- [ ] DevTools computed styles match `design.md` values
- [ ] Tab navigation — focus visible on any links
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If typography doesn't match `design.md` spec, stop and fix.

## Status

Completed