# Shiva — AI Engineer Portfolio ("shiva-os")

An AI-engineer portfolio designed to feel like an operating system rather
than a resume site. This first drop is the **Landing page** — the boot
sequence, hero, and all its motion/3D layers — built on the full stack
you specified.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS ·
Framer Motion · GSAP (installed, ready for scroll-triggered sections) ·
Lenis (smooth scroll) · React Three Fiber + Three.js (3D particle field) ·
Lucide icons.

## Run it locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. First load plays the boot sequence
once per browser session (gated via `sessionStorage`); refreshing again
in the same tab skips straight to the hero.

## What's built

- **Boot sequence** (`components/landing/BootSequence.tsx`) — the site's
  signature moment. The page literally boots like `shiva-os` before the
  hero appears, dissolving away with a blur transition. This is the one
  "bold" element per the design brief; everything else stays quiet
  around it.
- **Hero** (`components/landing/Hero.tsx`) — greeting, rotating role
  typing animation, one-line mission statement, three CTAs (Explore
  Projects / Download Resume / Contact Me), profile frame with an
  animated conic-gradient border.
- **3D particle field** (`ParticleField.tsx`) — React Three Fiber points
  cloud, ambient rotation + pointer parallax.
- **Neural network canvas** (`NeuralNetworkCanvas.tsx`) — a real 2D
  canvas graph of drifting, linking nodes layered behind the hero copy.
- **Aurora background** (`AuroraBackground.tsx`) — three drifting radial
  gradients + a faint grid, pure CSS, no JS cost.
- **Cursor spotlight** (`hooks/useCursorSpotlight.ts`) — a soft light
  that trails the pointer across dark sections.
- **Lenis smooth scroll** (`hooks/useLenis.ts`) — wired globally, skipped
  automatically for users with `prefers-reduced-motion`.
- **Magnetic button** (`components/ui/MagneticButton.tsx`) — reusable
  primary/ghost CTA that leans toward the cursor.
- SEO: metadata, Open Graph, Twitter card, `robots.ts`, `sitemap.ts`.

## What's next

The rest of the site structure — AI Dashboard, About, Skills orbit,
Projects, FlowBridge case study, AI Buddy Den, Experience, Timeline,
Achievements, Contact, the AI assistant chat widget, and the `Ctrl+K`
command palette — will land as further isolated features under
`components/<feature>/`, each mounted into `app/page.tsx` (or its own
route, for FlowBridge/AI Buddy Den) the same way `Hero` is now.

## Before shipping

- Replace the placeholder avatar in `ProfileFrame.tsx` with a real photo
  at `public/shiva-portrait.jpg` (import is stubbed in, just uncomment).
- Add a real `public/resume.pdf` — the Download Resume button already
  points at it.
- Add `public/og-image.png` (1200×630) for social previews.
- Swap the placeholder social URLs in `constants/site.ts`.
