# Build Blueprint

## Source Files

- `project-brief.md`
- `architecture.md`
- `design.md`

## Project Identity

AI Startup Investor Page — a single-page site for Muhammad Hakimi's AI startup to present founder info, deck link, and contact to investors/stockholders.

## Build Shape

Content-led site

## Version-One Promise

Live page on Vercel with founder name, short bio, 400×400px video introduction frame, "View Deck" primary CTA button, contact email and Calendly link, mobile-responsive, premium elegant co-founder style.

## Scope Lock

### Now

- Founder name: Muhammad Hakimi
- Short bio line (background/prior experience)
- Video introduction section: 400×400px landscape frame with border, 4K poster
- Deck link URL (Google Drive / Docsend / similar) — "View Deck" button
- Contact email address
- Calendar link (Calendly) or email-only contact
- Single-page responsive layout
- Deploy to Vercel

### Later

- Traction metrics / milestones
- Team section
- Financial highlights
- News/updates section
- Investor FAQ

### Never

- User login / authentication
- Dashboard or portfolio tracking
- Backend / database
- Payments
- Multiple pages
- Admin panel
- Analytics
- Fake logos, testimonials, stats, or lorem ipsum

## Architecture Summary

- Vite + React + plain CSS (no Tailwind)
- Single-page, no routing
- Four vertical sections: Hero → Video → Deck → Contact → Footer
- Static content via props/constants
- External links open in new tab with `rel="noopener noreferrer"`
- No localStorage, no client-side state
- File structure per `architecture.md`

## Data / State / Storage Rules

None. Content-led site — no persistent state, no localStorage, no backend.

## Design Direction Summary

**Borrow from Apple-like premium minimal:**
- Generous whitespace, refined typography scale, restrained color palette
- Subtle elevation, rounded corners, smooth micro-interactions
- Mobile-first fluid spacing, system font stack

**Do not copy:**
- Apple branding, logos, product imagery, marketing copy, proprietary icons

**Visual mood:** Premium elegant co-founder style — quiet confidence, credibility, sophistication.

**Key design specs:**
- Video frame: 400×400px, 12px radius, 1px border #D2D2D7, poster image
- Hero name: 32px/48px, weight 600; bio: 18px/20px
- Primary CTA: accent #0066CC or monochrome #1D1D1F, 8px radius, 14px/28px padding
- Section rhythm: 64px/96px spacing, max-width 720px centered
- Mobile: hero fits first screen, video scales to 90vw, CTA full-width 48px min height

## Implementation Rules

- Semantic HTML: header, main, section, footer, nav
- Heading hierarchy: h1 (name) → h2 (section heads)
- Alt text on video poster
- ARIA labels on icon-only links
- Focus visible on all interactive elements
- Reduced-motion respected
- No secrets, keys, or backend code
- Real content only (no placeholders in final build)
- Configure deck URL, email, Calendly URL via constants

## File and Folder Expectations

```
src/
  components/
    Header.jsx
    Hero.jsx
    VideoSection.jsx
    DeckSection.jsx
    ContactSection.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
  constants.js (deckUrl, email, calendlyUrl, videoPoster, videoUrl)
index.html
vite.config.js
package.json
```

## Work Card Plan

1. **01-project-setup** — Initialize Vite React app, install deps, verify `npm run dev`
2. **02-styles-foundation** — Add global CSS reset, variables, typography, spacing system
3. **03-header-hero** — Build Header + Hero components with name, bio
4. **04-video-section** — Build VideoSection with 400×400px frame, poster, play handling
5. **05-deck-section** — Build DeckSection with primary CTA button
6. **06-contact-footer** — Build ContactSection + Footer with email, Calendly, LinkedIn
7. **07-assemble-polish** — Wire all sections in App, verify mobile/desktop, fix spacing
8. **08-build-deploy** — `npm run build`, push to GitHub, deploy to Vercel, verify live

## Review Mirror

After each work card:
- Run `npm run dev` and verify in browser
- Check mobile (375px) and desktop (1280px) viewports
- Verify all links open correctly
- Confirm no console errors
- Update `build-status.md` with completed card

## Proof Ladder

1. Local dev server runs without errors
2. `npm run build` succeeds, `dist/` generated
3. GitHub repo created with clean history
4. Vercel deployment succeeds
5. Live URL loads on mobile and desktop
6. All links (deck, email, Calendly, LinkedIn) work
7. Video poster displays, frame renders correctly
8. No layout shift, no horizontal scroll, contrast passes

## 60-Second Explanation Template

"This is a single-page investor site for my AI startup. It shows who I am, a video intro, my pitch deck, and how to contact me. Built with Vite + React + plain CSS, deployed on Vercel. No backend, no login — just clean information for investors."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing
- Implement only the current work card
- Do not jump ahead
- Stop after verification
- Update `build-status.md` after each work card
- Do not add backend/auth/database/API unless the blueprint explicitly allows it
- Do not add secrets or keys to code
- Do not invent claims, testimonials, logos, or real numbers
- Apply content-led site guardrails: one page, one primary action, working links, mobile check, no fake content
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping