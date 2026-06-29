# AfriWear — Pan-African Traditional Fashion Marketplace

AfriWear is a digital marketplace dedicated to **African traditional wear**, connecting
buyers across the continent (and the diaspora) with authentic cultural fashion from
Nigeria, Ghana, Kenya, Senegal, Morocco and beyond — each piece sold with its cultural
story.

> Mission: preserve African heritage, empower local artisans, and make cultural fashion
> as accessible as any global brand.

This repository is the **MVP storefront** (Phase 1). It is a React single-page app that
showcases products, supports search/filtering, and a shopping cart.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** (build/dev tooling)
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
  App.tsx          Page layout + filtering logic
  main.tsx         App entry; mounts React and the Redux Provider
```

## Getting started

```bash
pnpm install      # install dependencies
pnpm run dev      # start the dev server (http://localhost:5173)
pnpm run build    # type-check and build for production -> dist/
pnpm run preview  # preview the production build locally
```

## Roadmap

- **Phase 1 (current):** MVP storefront — catalogue, search/filter, cart. ← *this repo*
- **Phase 2:** Backend API (Node/Express + MongoDB), product data from the API,
  user accounts, and **Paystack** checkout.
- **Phase 3+:** Vendor dashboards, logistics, and regional → pan-African expansion.

## Founder

Chiamaka Prosper Nkwazema — Founder & Lead Developer.
