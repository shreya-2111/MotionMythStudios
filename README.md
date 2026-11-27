# MotionMyth Studios

> **Where Creativity Never Sleeps.**

MotionMyth Studios is a creative visual studio based in Ahmedabad, Gujarat, India that transforms ideas into compelling visual experiences through 3D visualisation, motion graphics, video editing, VFX, social media content, and graphic design.

---

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Animation & Physics**:
  - [GSAP](https://greensock.com/gsap/) & ScrollTrigger
  - [Framer Motion](https://motion.dev/)
- **Smooth Scrolling**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind CSS & smooth scroll setup
│   │   ├── layout.tsx           # Root layout with SEO/OpenGraph metadata & Lenis provider
│   │   └── page.tsx             # Responsive foundation landing page
│   ├── components/
│   │   ├── motion/
│   │   │   └── MotionFadeIn.tsx # Reusable Framer Motion client wrapper
│   │   └── providers/
│   │       └── SmoothScrollProvider.tsx # Lenis smooth scrolling provider
│   ├── config/
│   │   └── site.ts              # Studio info, services, founders & contact config
│   ├── lib/
│   │   ├── gsap.ts              # GSAP & ScrollTrigger initialization
│   │   └── utils.ts             # Tailwind class merging utility (cn)
│   └── types/
│       └── index.ts             # TypeScript definitions
├── next.config.ts               # Next.js configuration
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the foundation site.

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```
