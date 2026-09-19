# Work Card 02 — Styles Foundation

## Goal

Implement global CSS foundation: reset, CSS custom properties (colors, spacing, typography), base styles per `design.md`.

## Inputs

- `design.md` color palette, typography scale, spacing rules
- `architecture.md` file expectations
- Vite + React scaffold from Work Card 01

## Files likely touched

```
src/index.css
src/App.css (optional, minimal)
```

## Instructions for the coding agent

1. In `src/index.css`:
   - Add CSS reset (box-sizing, margin/padding normalization)
   - Define CSS custom properties (`:root`) for:
     - Colors: `--bg`, `--text-primary`, `--text-secondary`, `--accent`, `--border`, `--btn-primary`, `--btn-primary-hover`, `--focus-ring`
     - Spacing: `--space-xs` (8px), `--space-sm` (16px), `--space-md` (24px), `--space-lg` (40px), `--space-xl` (64px), `--space-2xl` (96px)
     - Typography: `--font-stack`, `--fs-hero-name-mobile` (32px), `--fs-hero-name-desktop` (48px), `--fs-hero-bio-mobile` (18px), `--fs-hero-bio-desktop` (20px), `--fs-h2-mobile` (22px), `--fs-h2-desktop` (28px), `--fs-body-mobile` (17px), `--fs-body-desktop` (18px), `--fs-button` (17px), `--fs-footer` (13px), `--lh-tight` (1.1), `--lh-normal` (1.5), `--lh-relaxed` (1.6)
     - Border radius: `--radius-sm` (8px), `--radius-md` (12px)
     - Max width: `--max-width` (720px)
   - Base styles: `html`, `body` (font-family, font-size, line-height, color, background), `* { box-sizing: border-box }`
   - Focus visible: `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }`
   - Reduced motion: `@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }`
   - Container utility: `.container { max-width: var(--max-width); margin: 0 auto; padding: 0 var(--space-md); }`
   - Section spacing: `section { padding: var(--space-xl) 0; }` with media query for desktop `--space-2xl`
2. Verify `npm run dev` still works, no style regressions

## What not to do

- Do not add component-specific styles yet
- Do not add Tailwind or utility classes beyond what's defined
- Do not hardcode pixel values — use custom properties

## Done when

- `src/index.css` contains all custom properties and base styles from `design.md`
- Dev server runs, page renders with base typography/colors
- No console errors

## Verification steps

- [ ] CSS custom properties match `design.md` spec exactly
- [ ] `npm run dev` runs, page loads
- [ ] Base font stack, colors, spacing visible
- [ ] Focus ring appears on tab navigation
- [ ] Reduced motion respected (test in DevTools)

Design check: CSS foundation implements `design.md` color mood, typography feel, spacing, mobile rules.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Inspect `<html>` or `<body>` in DevTools — custom properties visible
- [ ] Tab through page — focus ring visible on any focusable element
- [ ] Toggle "Emulate CSS prefers-reduced-motion: reduce" in DevTools — transitions disabled
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If custom properties don't match `design.md` values, stop and fix before continuing.

## Status

Completed