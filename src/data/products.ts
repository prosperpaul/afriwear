import type { Product } from '../types/product';
import catalogue from './catalogue.json';

// Turn a country + garment name into a stable image filename slug,
// e.g. "Nigeria" + "Grand Boubou" -> "nigeria-grand-boubou".
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// The catalogue lives in catalogue.json (one entry per traditional wear).
// Here we add a stable id and a local image path so the rest of the app only
// imports from this module. Drop a photo named after the slug into
// public/products/ and it appears automatically (see that folder's README).
export const sampleProducts: Product[] = catalogue.map((item, index) => ({
  id: index + 1,
  name: item.name,
  country: item.country,
  price: item.price,
  category: item.category,
  description: item.description,
  image: `/products/${slugify(item.country)}-${slugify(item.name)}.jpg`,
}));

// Country filter options — every country in the catalogue, alphabetically.
export const countries = [
  'All',
  ...Array.from(new Set(sampleProducts.map((p) => p.country))).sort((a, b) =>
    a.localeCompare(b),
  ),
];

// Category filter options.
export const categories = ['All', 'Men', 'Women', 'Unisex'];

// Price brackets for the price filter. Each has a `test` predicate so the
// filtering logic stays trivial in App.tsx.
export const priceRanges: { label: string; test: (price: number) => boolean }[] = [
  { label: 'All Prices', test: () => true },
  { label: 'Under $50', test: (p) => p < 50 },
  { label: '$50 – $100', test: (p) => p >= 50 && p <= 100 },
  { label: 'Over $100', test: (p) => p > 100 },
];
