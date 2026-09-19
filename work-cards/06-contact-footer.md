# Work Card 06 — Contact Section & Footer

## Goal

Build `ContactSection` and `Footer` components with email, Calendly, LinkedIn links per `design.md`.

## Inputs

- `design.md` Contact: email + Calendly side-by-side desktop, stacked mobile; Footer: minimal, centered, small type
- `constants.js` CONTACT_EMAIL, CALENDLY_URL, LINKEDIN_URL
- `architecture.md` component map

## Files likely touched

```
src/components/ContactSection.jsx
src/components/Footer.jsx
src/App.jsx
src/App.css (or CSS modules)
```

## Instructions for the coding agent

1. Create `src/components/ContactSection.jsx` — semantic `<section aria-labelledby="contact-heading">`:
   - `<h2 id="contact-heading">Contact</h2>`
   - Contact links wrapper:
     - Email: `<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>`
     - Calendly: `<a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" aria-label="Schedule a meeting on Calendly (opens in new tab)">Schedule a Meeting</a>`
   - Desktop: flex row, gap var(--space-md), centered
   - Mobile: flex column, gap var(--space-sm), centered, min-height 44px tap targets
   - Link styles: color var(--accent), text-decoration none, underline on hover/focus
2. Create `src/components/Footer.jsx` — semantic `<footer>`:
   - `<p>&copy; {new Date().getFullYear()} Muhammad Hakimi</p>`
   - `<a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)">LinkedIn</a>`
   - Styles: font-size var(--fs-footer), color var(--text-secondary), centered, padding var(--space-lg) 0, border-top 1px solid var(--border)
   - Links: same style as contact links
3. Update `src/App.jsx` to import and render `<ContactSection />` and `<Footer />` after `<DeckSection />`
4. Add component styles using custom properties
5. Run `npm run dev` and verify

## What not to do

- Do not hardcode colors, spacing, typography — use custom properties
- Do not skip `rel="noopener noreferrer"` on external links
- Do not skip ARIA labels on icon-only or ambiguous links
- Do not use `<button>` for navigation links

## Done when

- ContactSection renders with email and Calendly links, responsive layout
- Footer renders with copyright and LinkedIn link
- Links styled consistently, hover/focus states work
- Mobile stacking works, tap targets ≥ 44px
- No console errors

## Verification steps

- [ ] Email link opens mailto: with correct address
- [ ] Calendly link opens in new tab with correct URL
- [ ] LinkedIn link opens in new tab with correct URL
- [ ] Desktop: email + Calendly side-by-side; Footer links inline
- [ ] Mobile (375px): email + Calendly stacked, 44px min height; Footer stacked
- [ ] Link colors: var(--accent), underline on hover/focus
- [ ] Footer: var(--fs-footer), var(--text-secondary), border-top var(--border)
- [ ] All external links have `rel="noopener noreferrer"` and ARIA labels
- [ ] Tab navigation — focus visible on all links

Design check: Contact and Footer follow `design.md` component style, mobile rules, accessibility basics.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Desktop (1280px): Contact links side-by-side, Footer inline
- [ ] Mobile (375px): Contact links stacked, Footer stacked, all tap targets ≥ 44px
- [ ] Click email — opens mail client
- [ ] Click Calendly — opens in new tab
- [ ] Click LinkedIn — opens in new tab
- [ ] Tab through all links — focus visible
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If responsive layout or link behavior doesn't match `design.md`, stop and fix.

## Status

Completed