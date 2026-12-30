# Seif Khaled Abdelsalam — Developer Portfolio

Minimalist personal engineering portfolio built with **Angular 22 (Zoneless)**, **Tailwind CSS**, and **GSAP**, designed with a Linear / Apple-inspired aesthetic featuring Dark & Light mode, GSAP scroll reveals, interactive project filtering, and enterprise engineering case studies.

## Tech Stack
- **Framework:** Angular 22 (Zoneless Change Detection, Standalone Components, Signals, `@for` / `@if` control flow)
- **Styling:** Tailwind CSS v3 + Inter & JetBrains Mono typography
- **Motion:** GSAP 3 + ScrollTrigger (with `prefers-reduced-motion` support)
- **Deployment:** Vercel

## Local Development
```bash
npm install
npm start
```

## Production Build
```bash
npm run build
```

## Updating Content
All profile metadata, enterprise case studies, featured projects, timeline entries, skills, and links (including LinkedIn URL) live in one typed file:
- [`src/app/data/portfolio.data.ts`](src/app/data/portfolio.data.ts)
