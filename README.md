# Mahanand Sharma — Multi-Experience 3D Developer Portfolio

A production-ready, interactive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber**, **Framer Motion**, **GSAP ScrollTrigger**, and **Neon PostgreSQL**.

Visitors can switch between **seven completely distinct visual experiences** in real time without page reloads—each powered by a single centralized content model managed through a built-in **Admin Studio** (`/admin`).

---

## Seven Curated UI Experiences

Accessible anytime via the **"Explore Experiences"** switcher in the navigation bar (persisted in `localStorage` and previewable via `/?exp=<id>`):

| # | Name | ID | Design Philosophy |
|---|------|----|-------------------|
| 01 | **THE AESTHETE** | `aesthetic` | Warm off-white editorial canvas, `Playfair Display` serif typography, and magazine-style case studies. |
| 02 | **NEO DIGITAL** | `futuristic` | Deep obsidian 3D WebGL universe with electric cyan/violet lighting, glassmorphism, custom cursor, and orbital skill nodes. |
| 03 | **PIXELVERSE** | `pixel` | Playable 8-bit retro RPG HUD (`Press Start 2P`), pixel sprite, Web Audio chiptune SFX (with mute), and `1–7` keyboard fast-travel. |
| 04 | **GRID SYSTEM** | `swiss` | Pure white 12-column architectural grid, stark black grotesque typography, and Swiss red accents. |
| 05 | **CREATIVE CHAOS** | `creative` | Oversized kinetic typography, scrolling tech marquee, asymmetric collage cards, and high-contrast neon accents. |
| 06 | **DEV TERMINAL** | `terminal` | Interactive Developer OS with boot sequence and live CLI commands (`help`, `about`, `experience`, `skills`, `projects`, `education`, `contact`, `resume`, `explore`, `clear`). |
| 07 | **DIMENSION** | `dimension` | Deep graphite spatial storytelling with metallic silver React Three Fiber 3D scenes and steel-blue lighting. |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4, `Geist`, `Geist Mono`, `Syne`, `Playfair Display`, `Press Start 2P`
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion, GSAP + ScrollTrigger
- **Database:** Neon PostgreSQL (`@neondatabase/serverless`) with Next.js `cacheTag` / `revalidateTag` on-demand revalidation
- **Icons:** Lucide React

---

## Project Architecture

```text
src/
├── app/
│   ├── admin/                  # Admin Studio route (/admin)
│   ├── api/
│   │   ├── admin/auth/         # Cookie-based admin authentication
│   │   ├── health/             # Live Neon PostgreSQL health check (/api/health)
│   │   └── portfolio/          # GET, PUT, and reset API with cache revalidation
│   ├── error.tsx               # Custom error boundary
│   ├── icon.svg                # Custom SVG favicon
│   ├── layout.tsx              # Root layout, fonts, SEO & Open Graph metadata
│   ├── not-found.tsx           # Custom 404 page
│   ├── page.tsx                # Server Component loading live portfolio content
│   ├── robots.ts               # Dynamic robots.txt
│   └── sitemap.ts              # Dynamic sitemap.xml
├── components/
│   ├── admin/                  # Admin Dashboard & form primitives
│   ├── experience-switcher/    # Switcher modal, preview cards, transitions, & shell
│   ├── sections/               # Shared section components for NEO DIGITAL
│   ├── three/                  # Lazy-loaded WebGL scenes & ErrorBoundary/fallback guard
│   └── ui/                     # Preloader, CustomCursor, MagneticButton, Navbar
├── data/
│   └── portfolio.ts            # Centralized PortfolioContent schema & defaults
├── db/
│   └── schema.sql              # PostgreSQL DDL for portfolio_content
├── experiences/
│   ├── aesthetic/              # THE AESTHETE
│   ├── creative/               # CREATIVE CHAOS
│   ├── dimension/              # DIMENSION + 3D spatial scene
│   ├── futuristic/             # NEO DIGITAL
│   ├── pixel/                  # PIXELVERSE
│   ├── swiss/                  # GRID SYSTEM
│   └── terminal/               # DEV TERMINAL
└── lib/
    ├── admin-auth.ts           # Timing-safe password & HMAC session verification
    ├── db.ts                   # Neon serverless client & auto-schema initializer
    └── portfolio-store.ts      # Cached DB read, save, and reset helpers
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```env
DATABASE_URL="postgresql://<user>:<password>@<endpoint>.neon.tech/<dbname>?sslmode=require"
ADMIN_PASSWORD="your-strong-admin-password"
ADMIN_SESSION_SECRET="your-random-32-char-secret"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
```

> **Note:** In production (`NODE_ENV=production`), `ADMIN_PASSWORD` is required—login will return `503` if it is not set.

### 3. Seed Neon PostgreSQL

```bash
npm run db:seed
```

This creates the `portfolio_content` table (if it doesn't exist) and seeds the `main` row with your default portfolio content and 7 experience configurations.

### 4. Run Locally

```bash
npm run dev
```

- **Portfolio:** `http://localhost:3000`
- **Admin Studio:** `http://localhost:3000/admin`
- **Health Check:** `http://localhost:3000/api/health`

---

## Admin Studio (`/admin`)

Sign in at `/admin` to manage everything on the live site:

- **Content Editors:** Hero & Identity, About Me, Professional Experience (with animated metric counters), Technical Skills, Featured Projects, Education & Certifications, and Contact & Footer.
- **Design Experience Manager:** Enable or disable individual experiences, set the default visitor experience, reorder experiences, customize display names, taglines, accent colors, and custom hero headlines, or preview any experience directly (`/?exp=<id>`).
- **Instant Publishing:** Saving updates Neon PostgreSQL and immediately revalidates the `/` cache.

---

## Production Verification

```bash
npm run lint
npm run build
npm run start
```

### Security & Production Features
- Security headers configured in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`).
- HTTP-only HMAC-signed admin session cookies (`ms_admin_session`) with timing-safe comparison.
- WebGL capability checks and React Error Boundaries with graceful CSS fallbacks.
- `prefers-reduced-motion` support across animations, 3D scenes, and experience transitions.

---

**Designed & Developed by Mahanand Sharma**
