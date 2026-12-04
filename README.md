# Heaven & Eve Coffee Cafe - Website Concept

A premium, editorial coffee & lifestyle website concept for **Heaven & Eve Coffee Cafe**, an intimate cafe on the Lagos mainland (Ketu, Alapere).

Built with Next.js 16, React 19, Tailwind CSS 4, Framer Motion, and Lucide icons.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (custom warm cream / espresso theme)
- **Motion:** Framer Motion 12
- **Icons:** Lucide React
- **Fonts:** Fraunces (editorial variable serif with optical sizing + SOFT axis) + DM Sans (UI sans-serif) via next/font/google

## Getting started

```bash
# 1. Install dependencies
npm install        # or: pnpm install / bun install / yarn install

# 2. Run the dev server
npm run dev        # or: pnpm dev / bun dev / yarn dev

# 3. Open the site
# Visit http://localhost:3000
```

No database, env vars, or external services required. All imagery is loaded from a CDN.

## Project structure

```
src/
  app/
    globals.css         Theme tokens, editorial utilities, cursor styles
    layout.tsx          Fonts (Fraunces + DM Sans) + metadata
    page.tsx            Section composition
  lib/
    images.ts           Image registry - replace URLs here with real brand photos
    site.ts             Brand constants (verified facts + placeholders)
    utils.ts            cn() helper
  components/site/
    Cursor.tsx          Desktop-only custom cursor (VIEW on images, magnetic on CTAs)
    Magnetic.tsx        Magnetic CTA button primitive
    Reveal.tsx          Scroll-reveal + stagger wrappers
    Navigation.tsx      Sticky nav with mobile menu overlay
    Hero.tsx            Split hero: image + overlaid headline, then wording + CTA section with polaroid accents
    BrandIntro.tsx      Editorial asymmetric introduction
    Signature.tsx       Four signature experiences (Coffee / Breakfast / Pastries / Drinks)
    MenuPreview.tsx     Editorial menu table
    TheSpace.tsx        Full-bleed image + horizontal marquee detail strip
    Social.tsx          Curated visual grid (Moments)
    Visit.tsx           Location / hours / contact + maps CTA
    Footer.tsx          Minimal elegant footer
```

## Typography

- **Fraunces** (variable serif) for all editorial moments: major headings, section titles, menu item names, brand mark, italic accent words. Loaded with optical sizing (opsz), SOFT axis (set to 50 for warmer curves), and WONK axis.
- **DM Sans** for all UI: navigation, body copy, descriptions, buttons, metadata, eyebrows.
- Weight hierarchy: h1/h2 use font-semibold (600), h3 uses font-medium (500), italic accent words use font-light (300), body uses 400.

## Hero structure

The hero is split into two parts:
1. **Image section** (~78svh) — full-bleed cafe image with the headline "Coffee, food & a little escape." overlaid and centered, plus a top metadata strip (location + hours).
2. **Wording section** (below, bone background) — a coffee cup icon, supporting copy, two CTAs (Explore Menu + Visit Heaven & Eve), and two angled polaroid-style photo accents on the sides (desktop only).

## Color palette

- **bone** #F4EFE6 — primary light surface
- **paper** #EBE2D2 — secondary light
- **espresso** #1A120C — deepest dark
- **bark** #2E1D12 — dark surface
- **coffee** #4A3528 — mid brown
- **mocha** #6B4D36 — warm mid-tone
- **latte** #C9B79C — soft warm accent on dark
- **clay** #B85C3B — warm terracotta accent (used sparingly)
- **olive** #7E7B5A — earthy secondary accent

Sections alternate dark/light for visual rhythm: DARK hero image > LIGHT hero wording > LIGHT brand intro > DARK signature > LIGHT menu > DARK space > LIGHT moments > DARK visit > LIGHT footer.

## Swapping in real brand photography

All imagery lives in **src/lib/images.ts** with semantic keys (hero, sigCoffee, spaceFull, m1, etc). Replace each URL with a real Heaven & Eve photo URL (or a local image in /public) and the entire site updates.

## Updating brand facts

All verified brand facts (address, hours, socials, tagline, average spend) live in **src/lib/site.ts**. Items marked as placeholders - phone number, WhatsApp, full menu items, per-item prices - are clearly labelled and waiting for the Heaven & Eve team to supply.

## Brand authenticity

- Verified facts gathered from the brand's public Instagram bio (@heavenandevecoffeecafe), X account (@heavenandeveCC), and public review sources (italawa.com.ng, Google reviews).
- No fake awards, reviews, statistics, or claims invented.
- Two menu items ("Fresh Orange Juice" and "Tea Cake") verified from public reviews; the rest of the menu preview is a clearly-labelled template.
- Prices intentionally blank (NGN -) pending the real menu.

## Design direction

- **Palette:** warm cream / bone base, deep espresso, soft charcoal, latte beige, clay accent
- **Typography:** Fraunces for editorial moments (bold, expressive, slightly retro), DM Sans for UI
- **Layout:** asymmetric 12-column grids, generous whitespace, fine 1px hairlines, subtle SVG grain texture, alternating light/dark sections
- **Motion:** subtle parallax, staggered text entrances, magnetic CTAs, scroll reveals, horizontal marquee in The Space section - kept quiet and premium
- **Custom cursor:** desktop-only, morphs to "VIEW" on images and reacts to CTAs
