# Work Card 08 — Build & Deploy

## Goal

Production build, push to GitHub, deploy to Vercel, verify live site.

## Inputs

- Complete, verified app from Work Card 07
- GitHub account ready
- Vercel account connected to GitHub
- `build-blueprint.md` proof ladder

## Files likely touched

```
dist/ (generated)
package.json (verify build script)
vercel.json (optional, for SPA fallback)
README.md (optional)
```

## Instructions for the coding agent

1. Run `npm run build` — verify `dist/` folder generated with `index.html`, assets
2. Initialize Git if not already: `git init`, `git add .`, `git commit -m "Initial commit: AI Startup Investor Page"`
3. Create GitHub repo (via GitHub CLI `gh repo create` or web UI), push:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
4. Deploy to Vercel:
   - Via Vercel CLI: `vercel --prod` (or connect repo in Vercel dashboard)
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - No environment variables needed
5. Verify live deployment:
   - Visit Vercel URL
   - Test mobile and desktop
   - Verify all links work
   - Verify video poster loads
   - Run Lighthouse/DevTools audit

## What not to do

- Do not commit `node_modules`, `.env`, or secrets
- Do not skip production build verification
- Do not deploy without testing `dist/` locally first (optional: `npx serve dist`)
- Do not add analytics, tracking, or backend code

## Done when

- `npm run build` succeeds
- GitHub repo exists with clean history
- Vercel deployment succeeds
- Live URL loads on mobile and desktop
- All links (deck, email, Calendly, LinkedIn) work
- Video poster displays
- No console errors on live site

## Verification steps

- [ ] `npm run build` exits 0, `dist/` contains `index.html`, `assets/`
- [ ] `npx serve dist` (optional) serves production build locally — verify
- [ ] GitHub repo created, code pushed, visible on GitHub
- [ ] Vercel deployment completes (green checkmark)
- [ ] Live URL: page loads, all sections render
- [ ] Mobile (375px): Hero fits, video scales, CTA full-width, contact stacked
- [ ] Desktop (1280px): Centered 720px, video 400×400px, CTA centered
- [ ] Click "View Deck" → opens deck URL in new tab
- [ ] Click email → opens mail client
- [ ] Click Calendly → opens in new tab
- [ ] Click LinkedIn → opens in new tab
- [ ] Video poster loads, controls work
- [ ] No console errors on live site
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90

Design check: Live site matches `design.md` visual mood, layout, mobile rules, accessibility, anti-slop rules.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Visit live Vercel URL on phone — verify mobile experience
- [ ] Visit live Vercel URL on desktop — verify desktop experience
- [ ] Test all four links (deck, email, calendly, linkedin)
- [ ] Verify video poster and frame
- [ ] Share URL with trainer for final check

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If build fails, deploy fails, or live site has regressions, stop and fix.

## Status

Not started