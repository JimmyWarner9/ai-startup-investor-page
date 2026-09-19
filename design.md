# Design Direction

## Design Inspiration URL

Apple-like premium minimal (fallback choice #2 from designmd.ai)

## What We Borrow

- Generous whitespace and breathing room
- Refined typography scale (system font stack, clear hierarchy)
- Restrained color palette (neutral grays, one accent)
- Subtle elevation/shadow for depth
- Rounded corners on interactive elements
- Smooth, purposeful micro-interactions (hover, focus)
- Mobile-first fluid spacing

## What We Do Not Copy

- Apple branding, logos, product imagery
- Marketing copy or slogans
- Exact component implementations
- Proprietary icon sets
- Any copyrighted visual identity

## Visual Mood

Premium elegant co-founder style — quiet confidence, credibility, sophistication without flash. Feels like a high-end founder profile page.

## Layout Rules

- Single-column vertical rhythm on mobile; max-width ~720px centered on desktop
- Section spacing: 64px mobile / 96px desktop between major sections
- Content padding: 24px mobile / 40px desktop horizontal
- Hero: name (large), bio (medium), ample space below
- Video section: 400×400px landscape container with subtle border/frame, centered, plays inline or links to full video
- Deck CTA: prominent primary button, full-width on mobile, fixed-width ~280px on desktop
- Contact: simple links, email + Calendly side-by-side on desktop, stacked on mobile
- Footer: minimal, centered, small type

## Color / Contrast Rules

- Background: #FAFAFA (off-white) or #FFFFFF
- Text primary: #1D1D1F (near-black)
- Text secondary: #6E6E73 (mid-gray)
- Accent: #0066CC (trust blue) or #1D1D1F (monochrome)
- Border/divider: #D2D2D7 (light gray)
- Button primary: accent fill, white text, 8px radius
- Button hover: darkened accent
- Focus ring: 2px accent, 2px offset
- All contrast ratios ≥ 4.5:1 (WCAG AA)

## Typography Feel

- Font stack: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- Scale (mobile / desktop):
  - Hero name: 32px / 48px, weight 600, line-height 1.1
  - Hero bio: 18px / 20px, weight 400, line-height 1.5
  - Section headings: 22px / 28px, weight 600
  - Body: 17px / 18px, weight 400, line-height 1.6
  - Button: 17px, weight 500
  - Footer: 13px, weight 400
- Letter-spacing: -0.02em on headings, normal on body

## Component Style

- Video frame: 400×400px, border-radius 12px, border 1px solid #D2D2D7, object-fit: cover, placeholder poster image
- Primary CTA button: padding 14px 28px, font-weight 500, transition 150ms ease
- Links: underline on hover, color inherits accent
- Card-like sections: no heavy shadows, subtle border or background shift only

## Mobile Rules

- First screen shows Hero name + bio (no scroll needed on common heights)
- Video section scales to 90vw max, maintains 1:1 aspect
- CTA button full-width, 48px min height touch target
- Contact links stacked, 44px min tap height
- Horizontal padding 24px consistent
- No horizontal scroll ever

## Accessibility Basics

- Semantic HTML: header, main, section, footer, nav
- Heading hierarchy: h1 → h2 → h3
- Alt text for video poster image
- ARIA labels on icon-only links (LinkedIn, Calendly)
- Focus visible on all interactive elements
- Reduced-motion respected for transitions
- Language attribute on html tag

## Anti-Slop Rules

- No fake logos or brand marks
- No fake testimonials
- No fake stats or metrics
- No "lorem ipsum" — real content only
- One clear primary action (View Deck)
- Readable on 375px phone width
- No auto-playing video with sound
- Video has poster frame and accessible controls

## Design Verification Checklist

- [ ] Hero fits first screen on 375×667 viewport
- [ ] Video frame renders 400×400px (or 90vw on mobile) with border
- [ ] Primary CTA visible without scroll on mobile hero
- [ ] All text ≥ 16px body, contrast ≥ 4.5:1
- [ ] Focus states visible on tab navigation
- [ ] Links open in new tab with rel="noopener noreferrer"
- [ ] Footer stays at bottom on short content
- [ ] No layout shift on load