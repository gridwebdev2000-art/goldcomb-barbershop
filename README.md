# Goldcomb Barbershop Website

Premium Next.js (App Router) + TypeScript + Tailwind CSS website for **Goldcomb Barbershop** in Surrey, BC.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```text
goldcomb/
├── app/
│   ├── layout.tsx          # Root layout, self-hosted fonts, SEO metadata, JSON-LD
│   ├── page.tsx            # Server Component scanning local assets
│   ├── globals.css         # Design system, tokens, film grain, GPU animations
│   └── sitemap.ts          # Sitemap XML route
├── components/
│   ├── Preloader.tsx       # < 2s intro curtain (sessionStorage + reduced-motion aware)
│   ├── Header.tsx          # Sticky glass header, mobile menu, mobile booking bar
│   ├── Hero.tsx            # Dual-layer portrait video hero + gold dust particles
│   ├── Experience.tsx      # Scroll-driven 5-step ritual + 6 signature service cards
│   ├── Barbers.tsx         # Team cards with graceful portrait placeholders
│   ├── Gallery.tsx         # Masonry grid (auto-scans /public/assets/photos/) + lightbox
│   ├── Reviews.tsx         # Animated 916 counter + 9 verbatim Google reviews
│   ├── Visit.tsx           # Address, phone, hours placeholder, lazy dark Google Map
│   ├── Footer.tsx          # Wordmark, navigation, contact, social placeholders
│   ├── ScrollProgress.tsx  # Top gold reading progress hairline
│   ├── WarmSpotlight.tsx   # Desktop-only subtle cursor spotlight
│   └── MotionEffects.tsx   # IntersectionObserver reveals, magnetic buttons, parallax
├── lib/
│   └── assets.ts           # Build-time filesystem scanner for video/team/gallery assets
├── netlify.toml            # Netlify Next.js runtime configuration
└── public/
    ├── assets/
    │   ├── video/          # hero.mp4 + hero-poster.jpg (optional hero.webm supported)
    │   ├── photos/         # Drop shop-*.{avif,webp,jpg} & work-*.{avif,webp,jpg} here
    │   └── team/           # Drop raj, ak, mj, ryder, amid.{avif,webp,jpg} here
    ├── apple-touch-icon.png
    ├── favicon.svg
    └── robots.txt
```

## TODO Before Final Launch

1. **Full weekly hours** — Add exact closing times per day in `components/Visit.tsx` and `openingHoursSpecification` in `app/layout.tsx`
2. **Barber portraits** — Add `raj.jpg`, `ak.jpg`, `mj.jpg`, `ryder.jpg`, `amid.jpg` into `public/assets/team/`
3. **Gallery photos** — Add `shop-*.jpg` and `work-*.jpg` (and optional `.avif`/`.webp`) into `public/assets/photos/`
4. **Social links** — Add official Instagram / Facebook URLs in `components/Footer.tsx`
5. **Service pricing & durations** — Optionally add once confirmed (`components/Experience.tsx`)
6. **Optional `hero.webm`** — Optionally encode `public/assets/video/hero.webm` alongside `hero.mp4`
7. **Official Goldcomb logo** — Replace generated `public/favicon.svg` and `public/apple-touch-icon.png` if you have vector brand logo artwork

## Deploy to Netlify

```bash
npm run build
netlify deploy --prod
```
