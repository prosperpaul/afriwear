# AfriWear — Pan-African Traditional Fashion Marketplace

AfriWear is a digital marketplace dedicated to **African traditional wear**, connecting
buyers across the continent (and the diaspora) with authentic cultural fashion from
Nigeria, Ghana, Kenya, Senegal, Morocco and beyond — each piece sold with its cultural
story.

> Mission: preserve African heritage, empower local artisans, and make cultural fashion
> as accessible as any global brand.

This repository is the **MVP storefront** (Phase 1). It is a Next.js (App Router) app that
showcases products, supports search/filtering, and a shopping cart.

## Tech stack

- **React 19** + **TypeScript**
- **Next.js 16** (App Router — framework, dev server, production build)
- **Tailwind CSS** (styling)
- **Redux Toolkit** + **React Redux** (cart state)
- **lucide-react** (icons)

## Project structure

```
src/
  components/      UI building blocks (Header, Filters, ProductCard, ProductGrid,
                   ProductModal, CartSidebar)
  data/            Sample product catalogue + filter options (products.ts)
  store/           Redux store, cart slice, and typed hooks
  types/           Shared TypeScript types (Product, CartItem)
  app/             Next.js routes: layout.tsx (fonts, metadata, Redux provider),
                   page.tsx (home page), StoreProvider.tsx, globals.css
  components/Storefront.tsx  Home page UI + filtering logic (client component)
```

## Getting started

```bash
pnpm install      # install dependencies
pnpm run dev      # start the dev server (http://localhost:3000)
pnpm run build    # type-check and build for production -> .next/
pnpm run start    # serve the production build locally
pnpm run lint     # run ESLint
```

### Customer accounts

Sign-in and accounts use [Supabase](https://supabase.com). Copy `.env.example` to `.env.local` and follow [docs/ACCOUNTS_SETUP.md](docs/ACCOUNTS_SETUP.md). Without those keys the site still works; accounts simply stay switched off.

## Roadmap

- **Phase 1 (current):** MVP storefront — catalogue, search/filter, cart. ← *this repo*
- **Phase 2:** Backend API (Node/Express + MongoDB), product data from the API,
  user accounts, and **Paystack** checkout.
- **Phase 3+:** Vendor dashboards, logistics, and regional → pan-African expansion.

## Founder

Chiamaka Prosper Nkwazema — Founder & Lead Developer.
