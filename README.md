# MotionMyth Studios

> **Where Creativity Never Sleeps.**

MotionMyth Studios is a creative visual studio based in Ahmedabad, Gujarat, India specializing in 3D visualisation, motion graphics, video editing, VFX, social media content, and graphic design.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/postcss`)
- **Animation & Smooth Scrolling:** [Framer Motion](https://motion.dev/), [GSAP](https://greensock.com/gsap/), [Lenis](https://lenis.darkroom.engineering/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Email Delivery:** [Resend](https://resend.com)

---

## Project Structure

```text
├── app/
│   ├── api/contact/route.ts    # Hardened inquiry endpoint (CSRF, rate limit, validation, Resend)
│   ├── error.tsx               # Route error boundary
│   ├── global-error.tsx        # Root error boundary
│   ├── globals.css             # Tailwind v4 tokens, typography & marquee keyframes
│   ├── icon.svg                # Site favicon
│   ├── layout.tsx              # Root layout, SEO metadata, JSON-LD & nonce propagation
│   ├── not-found.tsx           # Custom 404 page
│   ├── opengraph-image.tsx     # Dynamic Open Graph social preview card
│   ├── page.tsx                # Landing page assembling studio sections
│   ├── robots.ts               # robots.txt route
│   └── sitemap.ts              # sitemap.xml route
├── components/                 # UI & interactive section components
├── lib/                        # Environment validation, GSAP setup, brand icons, scroll, site config
├── proxy.ts                    # Next.js 16 Proxy generating per-request CSP nonces & security headers
├── next.config.ts              # Security headers, image config & compiler optimization
└── postcss.config.mjs          # Tailwind v4 PostCSS config
```

---

## Getting Started

### Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the studio site.

### Verification & Production Build
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```
