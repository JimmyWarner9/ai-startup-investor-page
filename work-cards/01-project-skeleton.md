# Work Card 01 — Project Skeleton

## Goal

Initialize Vite + React project, install dependencies, verify dev server runs.

## Inputs

- Node.js v22.23.2, npm v12.0.2 confirmed
- Project folder: `kdbm-lite-starter` (will be renamed)
- Stack: Vite + React + plain CSS

## Files likely touched

```
package.json
vite.config.js
index.html
src/main.jsx
src/App.jsx
src/index.css
src/App.css
```

## Instructions for the coding agent

1. Run `npm create vite@latest . -- --template react` in project root
2. Run `npm install`
3. Replace `src/index.css` with a minimal CSS reset + CSS custom properties for colors, spacing, typography from `design.md`
4. Update `index.html` title to "Muhammad Hakimi — AI Startup Founder"
5. Update `src/App.jsx` to render a simple shell: `<main><section>Hero</section><section>Video</section><section>Deck</section><section>Contact</section></main>`
6. Run `npm run dev` and verify it starts without errors

## What not to do

- Do not add Tailwind or other CSS frameworks
- Do not add routing, state management, or backend code
- Do not implement actual components yet — just the shell

## Done when

- `npm run dev` starts and serves on localhost
- Browser shows "Hero" "Video" "Deck" "Contact" text placeholders
- No console errors

## Verification steps

- [ ] `npm create vite@latest . -- --template react` succeeds
- [ ] `npm install` succeeds
- [ ] `npm run dev` starts on http://localhost:5173 (or similar)
- [ ] Page loads with placeholder sections visible
- [ ] No red errors in browser console

Design check: Project scaffold exists; no design rules apply yet.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` starts without errors
- [ ] Browser opens to localhost and shows the four placeholder section labels
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If `npm create vite` or `npm install` fails after two attempts, stop and ask trainer.

## Status

Completed