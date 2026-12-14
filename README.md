# 3D Product Hero — Next.js (`3d-product-hero-nextjs`)

[![Live Demo](https://img.shields.io/badge/Live-Demo-0EA5E9?style=for-the-badge&logo=vercel&logoColor=white)](https://3d-product-hero-nextjs.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

An interactive 3D product hero and landing experience for **More Nutrition — Matcha meets Protein**, built with Next.js, Three.js, GSAP, Tailwind CSS, and TypeScript.

**Live Preview:** [3d-product-hero-nextjs.vercel.app](https://3d-product-hero-nextjs.vercel.app)

## Features

- **Interactive 3D Product Canvas**: Real-time 3D jar rendering powered by Three.js (`src/components/JarCanvas3D.tsx`).
- **GSAP Preloader & Scroll Animations**: Centered SVG stroke-draw loading animation (`MoreWordmark.tsx`) transitioning into scroll-driven animations via GSAP and `ScrollTrigger` (`src/components/HeroExperience.tsx`).
- **Custom UI & Motion Details**:
  - Curved SVG marquee (`src/components/CurvedMarquee.tsx`)
  - Morphing CTA button (`src/components/MorphButton.tsx`)
  - Sketch-style annotations (`src/components/SketchAnnotations.tsx`)
  - Floating nutrition stat badges (`85 MG of Caffeine`, `95% less Sugar`, `20 G of Protein`)
- **Custom Typography & Responsive Design**: Local `Founders Grotesk Condensed` font weights configured in `src/app/layout.tsx` with Tailwind CSS v4.

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router, Turbopack)
- **UI**: React `19.3.0`, TypeScript `^5`
- **Styling**: Tailwind CSS `4.3.3`
- **3D Graphics**: Three.js `^0.187.0`
- **Animations**: GSAP `^3.15.1` (`ScrollTrigger`)
- **Linting**: ESLint `^9` (`eslint-config-next`)

## Project Structure

```text
├── public/
│   ├── assets/
│   └── models/
├── src/
│   ├── app/
│   │   ├── fonts/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── CurvedMarquee.tsx
│       ├── HeroExperience.tsx
│       ├── JarCanvas3D.tsx
│       ├── MoreWordmark.tsx
│       ├── MorphButton.tsx
│       ├── Navbar.tsx
│       └── SketchAnnotations.tsx
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build & run for production**

   ```bash
   npm run build
   npm run start
   ```

4. **Lint the codebase**

   ```bash
   npm run lint
   ```
