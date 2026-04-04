# Orbit Lounge Restaurant Website

## Overview

A full-stack restaurant website for "Orbit Lounge" — a space-themed restaurant with cosmic branding. Features online ordering (like Zomato/FoodPanda), table reservations, menu browsing, order tracking, and customer reviews.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/orbit-lounge)
- **Backend**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Animations**: Framer Motion
- **UI**: Tailwind CSS + Radix UI

## Artifacts

- **orbit-lounge** (react-vite) — Main restaurant website at `/`
- **api-server** (API) — Backend REST API at `/api`

## Features

- 3D animated hero with orbital planet, twinkling stars, parallax effects
- Full online ordering system (delivery, pickup, dine-in)
- Cart with localStorage persistence
- Live order tracking with animated status stages
- Table reservation system ("Reserve Your Orbit")
- Customer reviews with star ratings
- Menu with category filtering, search, featured dishes
- Real menu data: 31 items across 8 categories

## API Endpoints

- `GET /api/menu/categories` — Menu categories
- `GET /api/menu/items` — Menu items (filterable by category, featured, search)
- `GET /api/menu/items/:id` — Single item
- `GET/POST /api/orders` — Orders
- `GET /api/orders/:id` — Order detail/tracking
- `PATCH /api/orders/:id/status` — Update order status
- `GET/POST /api/reservations` — Table reservations
- `GET/POST /api/reviews` — Customer reviews
- `GET /api/featured` — Featured dishes + top rated + latest reviews
- `GET /api/stats` — Restaurant stats

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Branding

- Name: Orbit Lounge
- Theme: Deep space / cosmic / astronomy
- Colors: Deep black backgrounds, neon cyan (#00D4FF), electric blue glows, gold accents
- Tagline: "Where Every Meal is Out of This World"
- Logo: Planet with Saturn-like orbit ring in neon cyan
