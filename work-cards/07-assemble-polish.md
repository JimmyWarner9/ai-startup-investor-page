# Work Card 07 — Assemble & Polish

## Goal

Wire all sections in `App.jsx`, verify full page flow, fix spacing/polish per `design.md`.

## Inputs

- All components from Work Cards 03–06
- `design.md` section rhythm, layout rules, mobile rules
- `architecture.md` file expectations

## Files likely touched

```
src/App.jsx
src/App.css
src/index.css (minor adjustments)
```

## Instructions for the coding agent

1. Ensure `src/App.jsx` renders sections in order:
   ```jsx
   <Header />
   <main>
     <Hero />
     <VideoSection />
     <DeckSection />
     <ContactSection />
   </main>
   <Footer />
   ```
2. Verify section spacing: 64px mobile / 96px desktop between sections (via `section` padding in `index.css` or component styles)
3. Verify container max-width 720px, horizontal padding 24px mobile / 40px desktop
4. Polish:
   - Smooth scroll anchor links (optional: `html { scroll-behavior: smooth; }` with reduced-motion guard)
   - No layout shift on load (images have dimensions, font-display: swap if using web fonts — but we use system fonts)
   - Video poster has width/height attributes
   - All text contrast ≥ 4.5:1 (verify in DevTools)
   - Focus order logical (header → hero → video → deck → contact → footer)
5. Run `npm run dev` and test thoroughly

## What not to do

- Do not add new components or features
- Do not hardcode values — use custom properties
- Do not skip contrast verification
- Do not skip focus order check

## Done when

- Full page renders correctly on mobile and desktop
- Section rhythm matches `design.md`
- All links, video, focus, contrast verified
- No console errors
- No layout shift

## Verification steps

- [ ] Page loads, all 5 sections visible in order
- [ ] Mobile (375px): Hero fits first screen, video 90vw, CTA full-width, contact stacked, footer at bottom
- [ ] Desktop (1280px): Centered 720px, generous spacing, video 400×400px, CTA centered
- [ ] Section spacing: 64px/96px between sections
- [ ] Horizontal padding: 24px/40px
- [ ] All text contrast ≥ 4.5:1 (check DevTools)
- [ ] Tab order: header → hero → video → deck button → contact links → footer links
- [ ] Focus visible on all interactive elements
- [ ] Reduced motion respected
- [ ] No horizontal scroll at any viewport
- [ ] No console errors

Design check: Full page follows `design.md` layout rules, section rhythm, mobile rules, accessibility basics, anti-slop rules.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Mobile viewport (375×667): Hero fits first screen, all sections scroll naturally
- [ ] Desktop viewport (1280×800): Centered, balanced, no cramped sections
- [ ] Resize browser width 320px → 1440px — no layout break, no horizontal scroll
- [ ] Tab through entire page — focus order logical, focus ring visible
- [ ] All links (deck, email, calendly, linkedin) work
- [ ] Video poster loads, controls work
- [ ] Toggle reduced motion — transitions disabled
- [ ] Lighthouse/DevTools audit: contrast, accessibility no regressions

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If any design rule from `design.md` is violated, stop and fix.

## Status

Completed