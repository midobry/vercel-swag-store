# Vercel Swag Store

A modern e-commerce storefront built with **Next.js 16**, **React 19**, and **Tailwind CSS 4** — demonstrating advanced App Router features including the `"use cache"` directive, Suspense streaming, Server Actions, and React Server Components.

## Tech Stack

- **Next.js 16.2** — App Router, `"use cache"`, React Compiler
- **React 19** — Server Components, Server Actions, Suspense
- **Tailwind CSS 4** — utility-first styling
- **Lucide React** — icon library
- **pnpm** — package manager

## Features

- **Home page** — hero section with animated canvas, dynamic promo banner, featured products grid
- **Product detail** (`/products/[slug]`) — product image, info, real-time stock indicator, quantity selector, add to cart
- **Search** (`/search`) — text search with category filter, URL persistence, loading & empty states
- **Cart** (`/cart`) — session-based cart (cookie token), adjust quantity, remove items, subtotal calculation
- **Caching** — `"use cache"` with `cacheLife` / `cacheTag` for static data; dynamic reads for stock & promotions
- **Streaming** — Suspense boundaries with skeleton fallbacks for async server components
- **Error handling** — `error.tsx`, `not-found.tsx`, and `loading.tsx` at the app level

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home — hero, promo banner, featured products
│   ├── layout.tsx            # Root layout with header & footer
│   ├── loading.tsx           # Global loading skeleton
│   ├── error.tsx             # Global error boundary
│   ├── not-found.tsx         # 404 page
│   ├── products/[slug]/      # Product detail page + stock controls
│   ├── search/               # Search page with filters
│   └── cart/                 # Cart page
├── components/               # Shared UI components
│   ├── header.tsx            # Navigation + cart badge
│   ├── footer.tsx
│   ├── hero-canvas.tsx       # Animated hero canvas
│   ├── promo-banner.tsx      # Dynamic promotion banner
│   ├── product-card.tsx      # Product grid card
│   ├── search-form.tsx       # Search input + category filter
│   ├── stock-indicator.tsx   # Real-time stock status
│   ├── quantity-selector.tsx # +/- quantity control
│   ├── add-to-cart-button.tsx
│   └── cart-items.tsx        # Cart line items with mutations
└── lib/
    ├── api.ts                # API client (fetch + cache directives)
    ├── cart-actions.ts       # Server Actions for cart mutations
    ├── types.ts              # TypeScript type definitions
    └── utils.ts              # Shared utilities
```

## Getting Started

### Prerequisites

- **Node.js** 20+
- **pnpm** 9+

### Setup

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd vercel-swag-store
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Copy the environment file and fill in the values:
   ```bash
   cp .env.example .env.local
   ```

   | Variable | Description |
   | --- | --- |
   | `STORE_API_URL` | Base URL of the swag store API |
   | `STORE_API_BYPASS_TOKEN` | `x-vercel-protection-bypass` token for API auth |

4. Start the dev server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Run production server |
| `pnpm lint` | Run ESLint |

## Deployment

Deploy to [Vercel](https://vercel.com) with zero configuration:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Set the required environment variables (`STORE_API_URL`, `STORE_API_BYPASS_TOKEN`) in your Vercel project settings.
