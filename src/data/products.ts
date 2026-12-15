import type { Product } from '../types/product';
import catalogue from './catalogue.json';
import { regionForCountry } from './regions';
import illustrations from './illustrations.json';
import photos from './photos.json';

// Slugs of pieces whose photo is an AI illustration (shown with a label).
const illustrated = new Set<string>(illustrations);
// Slugs that have a photo (written by scripts/gen-photo-index.mjs).
const photographed = new Set<string>(photos);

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
export const sampleProducts: Product[] = catalogue.map((item, index) => {
  const slug = `${slugify(item.country)}-${slugify(item.name)}`;
  return {
  id: index + 1,
  slug,
  name: item.name,
  country: item.country,
  price: item.price,
  category: item.category,
  description: item.description,
  region: regionForCountry(item.country)?.slug ?? '',
  image: `/products/${slug}.jpg`,
  illustration: illustrated.has(slug),
  hasPhoto: photographed.has(slug),
  };
});

export function getProductBySlug(slug: string): Product | undefined {
  return sampleProducts.find((p) => p.slug === slug);
}

// Pieces to suggest alongside a product: same region first (same category
// preferred), then anything else, never the product itself.
export function relatedProducts(product: Product, count = 4): Product[] {
  const others = sampleProducts.filter((p) => p.id !== product.id);
  const score = (p: Product) =>
    (p.region === product.region ? 2 : 0) + (p.category === product.category ? 1 : 0);
  return [...others].sort((a, b) => score(b) - score(a) || a.id - b.id).slice(0, count);
}

// Sizes offered on every product page. "Made to measure" means the maker
// tailors it from the customer's measurements, taken when the order is confirmed.
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Made to measure'];

// Country filter options — every country in the catalogue, alphabetically.
export const countries = [
  'All',
  ...Array.from(new Set(sampleProducts.map((p) => p.country))).sort((a, b) =>
    a.localeCompare(b),
  ),
];

// Category filter options.
export const categories = ['All', 'Men', 'Women', 'Unisex'];

