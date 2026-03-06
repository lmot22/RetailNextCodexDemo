# RetailNext Storefront

Simple Next.js demo storefront.

## Requirements

- Node.js `20.9+`
- npm `10+`

## Library Versions

- `next`: `16.1.6`
- `react`: `19.2.3`
- `react-dom`: `19.2.3`
- `typescript`: `^5`
- `tailwindcss`: `^4`
- `eslint`: `^9`
- `vitest`: `^3.2.4`

## Setup

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Other Scripts

```bash
npm run lint
npm run test
npm run build
npm run start
```

## Landing Page Heuristics

- `New Arrivals`: derived from product `createdAt` in `lib/products.ts` (newest publish date first), then capped to 6 items.
- `Trending`: deterministic local score per product (category demand weight + freshness window + price tier + stable name hash), sorted descending and capped to 6 items.
- Both rails respect active category and header search query filters.

# SE-Interview-Starter-App
