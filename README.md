# Jatin Kumar — Portfolio

A modern, sleek, Clannad-inspired parallax portfolio website showcasing documentation-driven systems learning and **Autopilot-Bot (v2)**.

## Features
- **Dual Visual Themes:** Switch seamlessly between **Spring Hill** (light sakura morning) and **Illusionary World** (twilight navy with glowing Light Orbs).
- **Smooth Parallax:** Multi-plane SVG Hikarizaka hill, `Lenis` inertia scrolling, `Framer Motion` depth transforms, and a hardware-accelerated Canvas2D sakura petal / Light Orb particle layer.
- **Quiet Tide Ambient Piano:** Original opt-in Web Audio felt-piano & celesta loop with procedural hall reverb and volume control (muted by default).
- **Live GitHub Stats:** Fetches public repository metadata from GitHub REST API with a 1-hour `localStorage` cache and resume-verified static fallback.
- **Accessible & Lightweight:** Respects `prefers-reduced-motion`, keyboard-accessible modals (`Esc`), responsive across mobile and desktop.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Quick Customization
- **Add your portrait:** Drop your headshot at `public/portrait.jpg` and set `PORTRAIT_SRC = './portrait.jpg'` in `src/data/profile.ts`.
- **Phone visibility:** Set `showPhonePublicly: true` in `src/data/profile.ts` if you want to display your phone number publicly.
