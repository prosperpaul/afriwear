import type { Product } from '@/types/product';

// Everything the shop can filter and sort by, in one object.
export interface ShopFilters {
  search: string;
  regions: string[]; // region slugs; empty = all
  countries: string[]; // empty = all
  category: string; // 'All' | 'Women' | 'Men' | 'Unisex'
  maxPrice: number;
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
];

export function applyFilters(products: Product[], f: ShopFilters, sort: SortKey): Product[] {
  const term = f.search.trim().toLowerCase();
  const result = products.filter(
    (p) =>
      (!term ||
        p.name.toLowerCase().includes(term) ||
        p.country.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)) &&
      (f.regions.length === 0 || f.regions.includes(p.region)) &&
      (f.countries.length === 0 || f.countries.includes(p.country)) &&
      (f.category === 'All' || p.category === f.category) &&
      p.price <= f.maxPrice,
  );

  switch (sort) {
    case 'price-asc':
      return [...result].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...result].sort((a, b) => b.price - a.price);
    case 'name':
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    default:
      // Featured: pieces with a photo first, otherwise catalogue order.
      return [...result].sort((a, b) => Number(!!b.hasPhoto) - Number(!!a.hasPhoto));
  }
}
