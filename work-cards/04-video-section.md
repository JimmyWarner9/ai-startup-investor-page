# Work Card 04 — Video Section

## Goal

Build `VideoSection` component with 400×400px landscape frame, border, poster image per `design.md`.

## Inputs

- `design.md` Video frame: 400×400px, 12px radius, 1px border #D2D2D7, object-fit: cover, poster image
- `constants.js` VIDEO_POSTER, VIDEO_URL
- `architecture.md` component map

## Files likely touched

```
src/components/VideoSection.jsx
src/App.jsx
src/App.css (or CSS module)
public/video-poster.jpg (placeholder asset)
```

## Instructions for the coding agent

1. Add a placeholder poster image at `public/video-poster.jpg` (any 400×400px image, or generate a simple SVG placeholder)
2. Create `src/components/VideoSection.jsx` — semantic `<section aria-labelledby="video-heading">`:
   - `<h2 id="video-heading">Introduction</h2>`
   - Video wrapper: `<div class="video-frame">` containing:
     - `<video 
         width="400" 
         height="400" 
         poster={VIDEO_POSTER} 
         controls 
         preload="metadata"
         aria-label="Founder introduction video"
       >
         <source src={VIDEO_URL} type="video/mp4" />
       </video>`
   - Styles: width/height 400px, border-radius 12px, border 1px solid var(--border), object-fit: cover, background #f0f0f0
   - Mobile: max-width 90vw, height auto (maintain 1:1 aspect via aspect-ratio: 1/1)
   - Centered in container
3. Update `src/App.jsx` to import and render `<VideoSection />` after `<Hero />`
4. Add component styles using custom properties
5. Run `npm run dev` and verify

## What not to do

- Do not auto-play video with sound
- Do not hardcode colors/border — use custom properties
- Do not skip poster attribute
- Do not skip ARIA label

## Done when

- VideoSection renders with 400×400px frame (90vw on mobile)
- Poster image displays
- Border, radius match `design.md`
- Video controls accessible
- No console errors

## Verification steps

- [ ] Video frame renders 400×400px on desktop, 90vw on mobile (maintains 1:1)
- [ ] Border: 1px solid var(--border), radius 12px
- [ ] Poster image visible before play
- [ ] Native video controls work
- [ ] `aria-label` present on video element
- [ ] Section has `<h2>` heading
- [ ] Centered in container, proper section spacing

Design check: Video frame follows `design.md` component style, mobile rules, accessibility basics.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` runs, page loads
- [ ] Desktop: video frame 400×400px, centered, border visible
- [ ] Mobile (375px): video frame scales to ~90vw, maintains 1:1 aspect
- [ ] Poster image loads (no broken image icon)
- [ ] Click play — video controls appear, video plays (if URL valid)
- [ ] Tab to video — focus visible
- [ ] No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If frame dimensions or border don't match `design.md`, stop and fix.

## Status

Completed