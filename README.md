# Kishan Vishwakarma — Developer Portfolio

A premium, fully responsive developer portfolio built with Next.js 15 (App Router),
TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 15 (App Router, React Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom design tokens (CSS variables for theming)
- **Animation:** Framer Motion (page/section transitions, micro-interactions)
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **Email:** EmailJS (client-side, no backend required)
- **UI primitives:** Custom shadcn-style components (Button, Card, Badge, Input, Textarea)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your EmailJS credentials
(create a free account at https://www.emailjs.com):

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run the dev server

```bash
npm run dev
```

Visit http://localhost:3000

### 4. Build for production

```bash
npm run build
npm run start
```

## Assets you still need to add

The project ships with placeholder images (via placehold.co) and generic contact
details so it runs out of the box. Before shipping, replace these in `/public`:

| File | Purpose |
|---|---|
| `public/favicon.ico` | Browser tab icon |
| `public/apple-touch-icon.png` | iOS home screen icon |
| `public/icon-192.png`, `public/icon-512.png` | PWA manifest icons |
| `public/og-image.png` (1200×630) | Social share preview image |
| `public/resume.pdf` | Downloaded when "Download Resume" is clicked |

Also update:
- `src/data/constants.ts` — your real name, bio, projects, experience, socials, contact info
- `src/app/layout.tsx` → `SITE_CONFIG.url` — your real production domain
- Replace `https://placehold.co/...` image URLs throughout `constants.ts` and `Hero.tsx`
  with your real screenshots/photo once you have them.

## Project Structure

```
src/
  app/                 # Routes (App Router) — one folder per page
    about/ skills/ projects/ experience/ certifications/
    services/ testimonials/ blog/[slug]/ contact/
    layout.tsx         # Root layout: fonts, metadata, providers, global effects
    page.tsx           # Home page
    sitemap.ts          robots.ts          manifest.ts
  components/
    layout/            # Navbar, MobileMenu, Footer
    sections/          # Hero, About, Skills, Projects, Experience, etc.
    effects/           # Cursor, scroll progress, particles, marquee, reveal...
    theme/             # ThemeProvider, ThemeToggle
    ui/                # Button, Card, Badge, Input, Textarea
  data/constants.ts    # Single source of truth for all content
  hooks/               # useScrollProgress, useMousePosition, useTypingEffect
  lib/                 # cn() utility, EmailJS wrapper
  types/               # Shared TypeScript interfaces
```

## Features Implemented

- Dark mode by default with a light mode toggle (CSS-variable based theming)
- Terminal-styled hero with a typing animation as the signature visual element
- Scroll progress bar, scroll-to-top button, custom cursor (desktop only)
- Canvas-based ambient particle background with mouse interaction
- Section reveal animations on scroll (Framer Motion `whileInView`)
- Animated skill progress cards, filterable project grid, testimonial slider
- Contact form with Zod validation, EmailJS integration, and a success animation
- Full SEO: dynamic metadata, Open Graph/Twitter cards, `sitemap.ts`, `robots.ts`
- PWA manifest, responsive nav with a full-screen mobile menu
- Accessible: visible focus states, `prefers-reduced-motion` respected, semantic markup

## Deployment

### Vercel (recommended)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the repo at https://vercel.com/new.
3. Add the three `NEXT_PUBLIC_EMAILJS_*` environment variables in the Vercel project settings.
4. Deploy — Vercel auto-detects Next.js, no config needed.

### Netlify

1. Push this repo to your Git provider.
2. Create a new site at https://app.netlify.com from your repo.
3. Build command: `npm run build` — Publish directory: `.next`
   (Netlify's Next.js Runtime plugin handles the rest automatically).
4. Add the same environment variables under Site settings → Environment variables.

## Notes

- This project was scaffolded and written in an environment without npm registry
  access, so dependencies have **not** been installed or build-verified here.
  Run `npm install && npm run build` locally as your first step to catch any
  version-specific issues before deploying.
- Three.js was intentionally left out of the hero/background in favor of a
  lightweight canvas particle system — it renders the same ambient effect at a
  fraction of the bundle size, keeping Lighthouse performance scores high.
