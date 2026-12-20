# AMMAZE — Apple-Style Full-Stack Apparel Store

An Apple-inspired, editorial full-stack clothing e-commerce platform built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Prisma + SQLite**, and smooth scroll-scrubbed `<canvas>` WebP sequences extracted from video via `ffmpeg`.

## Features

- **Scroll-Scrubbed Cinematic Chapters:** Sticky `<canvas>` frame-by-frame sequences with progressive preloading, `requestAnimationFrame` lerp inertia, and per-video `dt`-based velocity capping so even fast mouse scrolling plays smoothly at a controlled pace.
  - **Hero Chapter** — 150 WebP frames (`public/frames/hero/`)
  - **Fabric / Pattern Chapter** — 515 WebP frames (`public/frames/fabric/`)
  - **Weave Macro Chapter** — 265 WebP frames (`public/frames/weave/`)
- **Editorial Storytelling:** Action strip, Journal Chapter 01–04 editorial grid (`public/editorial/`), featured product grid (`public/products/`), and GSM fabric specifications.
- **Full-Stack E-Commerce:**
  - Product catalog & filtering (`/shop`)
  - Product detail pages with variant/size selection (`/products/[slug]`)
  - Persistent shopping cart (`/cart` & `/api/cart`)
  - Checkout & order creation (`/checkout` & `/api/orders`)
  - Authentication & user accounts (`/account`, `/api/auth/*`) using `bcryptjs` + Zod validation
  - Admin dashboard (`/admin`, `/api/admin/orders/[id]`)

## Tech Stack

- **Framework:** Next.js 15.5 (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4, Lucide Icons
- **Database:** Prisma 6.16 + SQLite
- **Auth & Validation:** `bcryptjs`, `zod`
- **Media Pipeline:** `ffmpeg` (MP4 → WebP frame sequences)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (.env)
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-random-secret"

# 3. Push schema, generate client, and seed database
npx prisma db push
npx prisma generate
npx tsx prisma/seed.ts

# 4. Run development server
npm run dev
```

For production:

```bash
npm run build
npm run start -- -p 3000
```

## Video Frame Pipeline

To regenerate WebP scroll frames from source MP4 videos, update and run:

```bash
bash scripts/process-video.sh
```

## Demo Accounts (from `prisma/seed.ts`)

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@ammaze.studio` | `admin1234` |
| Member | `member@ammaze.studio` | `customer1234` |

## Contact

- Email: jayuu3654@gmail.com
