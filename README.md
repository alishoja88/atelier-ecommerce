# Atelier — Premium Fashion E-Commerce

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12-ff0055?style=flat-square&logo=framer)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-ff4154?style=flat-square)
![Vitest](https://img.shields.io/badge/Vitest-passing-6e9f18?style=flat-square&logo=vitest)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2ead33?style=flat-square&logo=playwright)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

A modern, full-featured fashion e-commerce platform built with Next.js 16 and the latest React ecosystem. Designed as a senior front-end portfolio piece demonstrating production-level architecture, premium UI/UX, and comprehensive testing.

**[Live Demo](https://atelier-ecommerce-psi.vercel.app)** · **[View Code](https://github.com/alishoja88/atelier-ecommerce)** · **[Report Bug](https://github.com/alishoja88/atelier-ecommerce/issues)**

---

## Screenshots

| Landing Page | Shop Page |
|---|---|
| ![Landing](public/screenshots/ecommerce/Screenshot1.png) | ![Shop](public/screenshots/ecommerce/Screenshot2.png) |

| Product Detail | Cart |
|---|---|
| ![Detail](public/screenshots/ecommerce/Screenshot3.png) | ![Cart](public/screenshots/ecommerce/Screenshot4.png) |

---

## Features

### Pages
- **Landing Page** — Cinematic fullscreen hero with floating navbar, thumbnail strip, scroll-triggered product showcase, community fan gallery, and editorial footer with oversized brand name
- **Shop / Product Listing** — 194 real products from DummyJSON API with category filtering, keyword search, sort options, and numbered pagination
- **Product Detail** — Full-page product view with animated image gallery, size/color selector, real ratings, customer reviews, and related products
- **Cart** — Real-time cart management with quantity controls, promo code input, and order summary
- **Wishlist** — Save and manage favorite products with persistent global state

### UI & Interactions
- Fly-to-cart animation with React portal rendering
- Quick View modal — preview product without page navigation
- Scroll-triggered stagger animations with Framer Motion `useInView`
- Animated image gallery with `AnimatePresence` transitions
- Hover zoom effect on product cards
- Dynamic badge system — New, Sale, Trending
- Fully responsive — mobile, tablet, desktop

### Technical
- Next.js 16 App Router with server components by default
- Zustand for global cart & wishlist state — no boilerplate
- TanStack Query v5 for data fetching, caching & pagination
- Tailwind CSS v4 with custom brand tokens via `@theme`
- Custom adapter layer — transforms API data into app types
- 91 tests: 53 unit/integration (Vitest) + 38 E2E (Playwright)

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Global State | Zustand v5 |
| Server State | TanStack Query v5 |
| HTTP Client | Axios |
| API | DummyJSON (194 real products) |
| Unit Tests | Vitest + Testing Library |
| E2E Tests | Playwright (Chrome + Safari) |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |

---

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── (store)/                # Store layout group
│   │   ├── shop/               # Product listing page
│   │   │   └── [id]/           # Product detail page
│   │   ├── cart/               # Cart page
│   │   ├── wishlist/           # Wishlist page
│   │   ├── checkout/           # Checkout page
│   │   ├── about/              # About page
│   │   └── contact/            # Contact page
│   └── page.tsx                # Landing page
│
├── components/
│   ├── ui/                     # Shared UI (Button, Badge, Card...)
│   ├── layout/                 # HeroNavbar, Footer
│   ├── landing/                # Landing page sections
│   ├── shop/                   # ProductCard, ProductGrid, Filters
│   ├── product-detail/         # ImageGallery, ProductInfo, Tabs
│   ├── cart/                   # CartItemCard, OrderSummary
│   ├── about/                  # About page sections
│   └── contact/                # Contact page sections
│
├── store/                      # Zustand stores
│   ├── cartStore.ts            # Cart state & actions
│   └── wishlistStore.ts        # Wishlist state & actions
│
├── lib/
│   ├── axios.ts                # Axios instance (baseURL config)
│   ├── queries.ts              # TanStack Query hooks
│   └── adapters.ts             # API → App type transformers
│
├── types/                      # TypeScript interfaces
│   ├── product.ts              # Product, ProductDetail, Badge
│   └── api.ts                  # ApiProduct, ApiCategory
│
├── hooks/                      # Custom React hooks
├── services/                   # API service layer
├── constants/                  # Routes, query keys
├── utils/                      # cn(), format helpers
│
└── tests/
    ├── setup.ts                # jest-dom matchers
    ├── unit/                   # Pure logic tests
    │   ├── adapters.test.ts
    │   ├── stores.test.ts
    │   └── utils.test.ts
    ├── integration/            # Component tests
    │   ├── ProductCard.test.tsx
    │   ├── cartStore.test.ts
    │   └── Pagination.test.tsx
    └── e2e/                    # Playwright specs
        ├── navigation.spec.ts
        ├── shop.spec.ts
        ├── cart.spec.ts
        └── product-detail.spec.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alishoja88/atelier-ecommerce.git

# Navigate to the project
cd atelier-ecommerce

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

No environment variables required. The project uses the public [DummyJSON API](https://dummyjson.com) — no API key needed.

---

## Testing

### Unit & Integration Tests (Vitest)

```bash
# Run all tests
npm run test

# Run with interactive UI
npm run test:ui

# Run with coverage report
npm run test:coverage
```

**Results:**

| File | Type | Tests | Status |
|------|------|-------|--------|
| `unit/adapters.test.ts` | Unit | 14 | Pass |
| `unit/stores.test.ts` | Unit | 14 | Pass |
| `unit/utils.test.ts` | Unit | 3 | Pass |
| `integration/ProductCard.test.tsx` | Integration | 8 | Pass |
| `integration/cartStore.test.ts` | Integration | 5 | Pass |
| `integration/Pagination.test.tsx` | Integration | 9 | Pass |
| **Total** | | **53** | **All passing** |

### E2E Tests (Playwright)

```bash
# Run E2E tests (dev server must be running)
npm run test:e2e

# Run with browser visible
npm run test:e2e:headed

# Open Playwright interactive UI
npm run test:e2e:ui
```

**Results:**

| Spec | Tests | Chrome | Mobile Safari |
|------|-------|--------|---------------|
| `navigation.spec.ts` | 5 | Pass | Pass |
| `shop.spec.ts` | 4 | Pass | Pass |
| `cart.spec.ts` | 5 | Pass | Pass |
| `product-detail.spec.ts` | 5 | Pass | Pass |
| **Total** | **38** | **19/19** | **19/19** |

---

## Architecture Decisions

### Server vs Client Components
Pages are server components by default. `"use client"` is only added where hooks or animations are needed, keeping the bundle size minimal and performance optimal.

### State Management Strategy
- **Zustand** handles UI state (cart, wishlist) — lightweight with no boilerplate
- **TanStack Query** handles server state — automatic caching, background refetching, and pagination with `keepPreviousData`

### Adapter Pattern
A custom adapter layer (`lib/adapters.ts`) transforms raw API responses into app-specific types. This decouples the UI from the API schema, making it resilient to API changes and centralizing business logic like badge assignment and price calculation.

### Feature-Based Folder Structure
Components are organized by feature/page rather than by type. This makes it easy to find all code related to a specific page and scales well as the project grows.

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit & integration tests |
| `npm run test:ui` | Run tests with Vitest UI |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run test:e2e:headed` | E2E tests with browser visible |
| `npm run test:e2e:ui` | Open Playwright interactive UI |

---

## License

MIT License — feel free to use this project as inspiration or reference for your own work.

---

<div align="center">
  <p>Built with care by <a href="https://github.com/alishoja88">Ali Shoja</a></p>
  <p>
    <a href="https://atelier-ecommerce-psi.vercel.app">Live Demo</a> ·
    <a href="https://github.com/alishoja88/atelier-ecommerce">GitHub</a>
  </p>
</div>
