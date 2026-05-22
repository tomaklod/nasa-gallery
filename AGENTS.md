<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# NASA APOD Gallery

A Next.js 16 photo gallery for NASA's Astronomy Picture of the Day (APOD) API.

## Stack

- **Next.js 16** (App Router, standalone output)
- **React 19**
- **Tailwind CSS v4**
- **shadcn/ui** (base theme, Radix primitives)
- **TypeScript**

## Project structure

```
src/
  app/
    page.tsx          — Main gallery page (client component)
    layout.tsx        — Root layout with metadata
    loading.tsx       — Route-level loading skeleton
    error.tsx         — Route-level error boundary
    api/apod/
      route.ts        — GET /api/apod?date=YYYY-MM-DD
      today/route.ts  — GET /api/apod/today
      range/route.ts  — GET /api/apod/range?start_date=...&end_date=...
      random/route.ts — GET /api/apod/random?count=N
  components/
    hero.tsx          — Full-width hero with today's APOD
    image-grid.tsx    — Responsive 2/3/4-col grid with skeletons
    image-card.tsx    — Clickable card (image + title + date)
    lightbox.tsx      — Dialog modal with full image + explanation
    date-picker.tsx   — Date input + submit to navigate dates
    ui/               — shadcn/ui primitives (card, dialog, badge, skeleton, sheet, button)
  lib/
    nasa-api.ts       — NASA APOD API fetch helpers (server-side)
    types.ts          — ApodEntry TypeScript interface
    utils.ts          — cn() helper from shadcn
```

## Environment variables

| Variable        | Default    | Description             |
|-----------------|------------|-------------------------|
| `NASA_API_KEY`  | `DEMO_KEY` | NASA API key (rate-limited at DEMO_KEY) |

Get a free key at https://api.nasa.gov/

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Docker

```bash
docker build -t nasa-gallery .
docker run -p 3000:3000 -e NASA_API_KEY=your_key nasa-gallery
```

## Design

- Light theme, white background, gray cards
- Accent color `#5e6ad2` (Linear/Notion style)
- Mobile-first responsive (2 → 3 → 4 columns)
- Fade-in animations on grid cards, hover scale on images
- Sticky header with date navigation
