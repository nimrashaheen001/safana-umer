# Safana Umer — Bridal Atelier Website

A React + Vite site for the Safana Umer bridal makeup, hairstyling and jewellery-styling
atelier, animated with Framer Motion.

## Stack

- React 18
- Vite 5
- Framer Motion 11
- Plain CSS (no framework) — all styling lives in `src/index.css`

## Getting started

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

### With npm

```bash
npm install
npm run dev        # start the dev server (hot reload)
npm run build       # build for production → outputs to dist/
npm run preview      # preview the production build locally
```

### With pnpm

No extra setup needed — the same `package.json` works with pnpm:

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

Either one prints a local URL (usually `http://localhost:5173`) — open that in your browser.

## Project structure

```
├── index.html              Vite HTML entry point (fonts + <div id="root">)
├── src/
│   ├── main.jsx             React entry point, mounts <App />
│   ├── App.jsx               Top-level layout, composes every section
│   ├── index.css             All styles (design tokens, layout, responsive rules)
│   ├── data.js                Copy & content: nav links, services, gallery, testimonials
│   ├── utils.js               Shared easing curve + scroll-reveal animation helper
│   ├── assets/                 The six photos used across the site (5 bridal + 1 flatlay)
│   └── components/
│       ├── IntroLoader.jsx       Opening sequence: the makeup flatlay assembles tile by
│       │                          tile, holds, then shatters outward in 3D space before
│       │                          revealing the site (skippable, respects reduced motion)
│       ├── ProgressBar.jsx      Thin gold scroll-progress bar (top of page)
│       ├── CursorGlow.jsx        Ambient cursor-follow glow (desktop only)
│       ├── Nav.jsx                 Sticky nav, blurs on scroll
│       ├── MobileMenu.jsx           Full-screen animated mobile nav
│       ├── Hero.jsx                  Letter-stagger title, parallax + idle-floating +
│       │                              cursor-tilted 3D mirror photo, magnetic CTA buttons
│       ├── FaceFocus.jsx               Scroll-pinned cinematic zoom into the bride's face,
│       │                                with a vignette and crossfading captions
│       ├── Story.jsx                    "About" section with hallmarks list
│       ├── BrideJourney.jsx              Scroll-pinned horizontal filmstrip — five bridal
│       │                                  frames physically move across the screen as you
│       │                                  scroll down the page
│       ├── Services.jsx                    Offset 4-card services grid
│       ├── ThreadDivider.jsx                Animated gold "thread" line-draw divider used
│       │                                     between sections
│       ├── Gallery.jsx                       Editorial photo mosaic with per-card 3D
│       │                                      cursor-tilt (mouse-follow parallax)
│       ├── Lightbox.jsx                       Click-to-enlarge modal for the gallery
│       ├── Testimonials.jsx                    Auto-rotating quote carousel
│       ├── MagneticButton.jsx                   Reusable "magnetic" hover button
│       ├── Booking.jsx                           Enquiry form + studio contact details
│       └── Footer.jsx
```

## About the intro animation

On first load, `IntroLoader.jsx` renders the makeup flatlay photo as a grid of tiles
(CSS `background-position` trick, no image slicing needed). The tiles fade in together to
assemble the full image, hold for a beat, then each tile flies outward along its own vector
away from the image's center — with random rotation on `rotateX`/`rotateY` and a negative
`z` translate for real 3D depth (via Framer Motion's `z` + `perspective`) — before the
overlay unmounts and the site underneath is revealed. There's a "Skip" button in the corner,
and it's disabled in favor of a quick fade when `prefers-reduced-motion` is on.

## Things to customize before going live

- **Contact details** — replace the placeholder phone number and Instagram handle in
  `src/components/Booking.jsx`.
- **Booking form submission** — the form currently only shows a confirmation message in the UI;
  it doesn't send data anywhere. Wire the `onSubmit` handler in `Booking.jsx` up to a service like
  [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or your own API.
- **Copy** — all text content lives in `src/data.js` (services, testimonials, hallmarks, nav
  links) and directly in each component for headings/paragraphs.
- **Images** — swap files in `src/assets/` and update the imports in `src/data.js`.

## Deploying

This is a static site once built. `npm run build` outputs a `dist/` folder you can deploy to
Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any static host.
