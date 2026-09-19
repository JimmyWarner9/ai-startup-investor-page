# Work Card 05 — Deck Section

## Goal

Build `DeckSection` component with primary CTA button linking to pitch deck per `design.md`.

## Inputs

- `design.md` CTA: accent fill, white text, 8px radius, 14px/28px padding, weight 500, transition 150ms
- `constants.js` DECK_URL
- `architecture.md` component map

## Files likely touched

```
src/components/DeckSection.jsx
src/App.jsx
src/App.css (or CSS module)
```

## Instructions for the coding agent

1. Create `src/components/DeckSection.jsx` — semantic `<section aria-labelledby="deck-heading">`:
   - `<h2 id="deck-heading">Pitch Deck</h2>`
   - CTA button: `<a 
       href={DECK_URL} 
       target="_blank" 
       rel="noopener noreferrer" 
       className="btn btn-primary"
       aria-label="View pitch deck (opens in new tab)"
     >View Deck</a>`
   - Button styles: background var(--btn-primary), color white, border-radius var(--radius-sm), padding 14px 28px, font-weight 500, font-size var(--fs-button), transition 150ms ease, display inline-block, text-decoration none
   - Hover: background var(--btn-primary-hover)
   - Focus: uses global focus-visible
   - Mobile: full-width (display block, text-align center), min-height 48px
   - Desktop: inline-block, fixed width ~280px, centered via container text-align
2. Update `src/App.jsx` to import and render `<DeckSection />` after `<VideoSection />`
3. Add button styles to `src/App.css` using custom properties
4. Run `npm run dev` and verify

## What not to do

- Do not use `<button>` for navigation — use `<a>` with proper rel
- Do not hardcode colors — use custom properties
- Do not skip `rel="noopener noreferrer"`
- Do not skip `aria-label` explaining new tab behavior

## Done when

- DeckSection renders with "Pitch Deck" heading and "View Deck" button
- Button matches `design.md` primary CTA spec exactly
- Click opens DECK_URL in new tab
- Mobile: full-width, 48px min height; Desktop: centered fixed-width
- No console errors

## Verification steps

- [ ] "View Deck" button visible with correct styling
- [ ] Background var(--btn-primary), text white, radius 8px, padding 14px 28px
- [ ] Hover darkens (var(--btn-primary-hover))
- [ ] Focus ring visible (global focus-visible)
- [ ] Click opens DECK_URL in new tab
- [ ] Mobile: button full-width, min-height 48px
- [ ] Desktop: button ~280px wide, centered
- [ ] `rel="noopener noreferrer"` present
- [ ] `aria-label` describes new tab behavior

Design check: Primary CTA follows `design.md` button style, mobile rules, accessibility basics.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Desktop: CTA button centered, correct size, hover/focus states work
- [ ] Mobile (375px): CTA button full-width, 48px tall, tap works
- [ ] Click button — opens DECK_URL in new tab (verify URL)
- [ ] Tab to button — focus ring visible
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If button styling or behavior doesn't match `design.md`, stop and fix.

## Status

Completed