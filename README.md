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

- `New Arrivals`: inventory-based feed (`lib/homepage-feeds.ts`) limited to products added in the last 30 days, sortable by `dateAdded` or `category`.
- `Trending Now`: velocity-based feed (`lib/homepage-feeds.ts`) ranked by a placeholder blend of 72-hour `viewEvents` and `addToCartEvents`.
- Homepage module shell: `components/new-arrivals-trending-module.tsx` with separate shell components for each feed.

## Homepage Feed APIs

- `GET /api/homepage/new-arrivals`
- Query params:
  - `category`: `all | t-shirt | pants | sweatshirt`
  - `sortBy`: `dateAdded | category`
  - `sortDirection`: `asc | desc`
  - `limit`: positive integer
- `GET /api/homepage/trending-now`
- Query params:
  - `category`: `all | t-shirt | pants | sweatshirt`
  - `windowHours`: positive integer (defaults to `72`)
  - `limit`: positive integer

# SE-Interview-Starter-App
