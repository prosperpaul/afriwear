'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { sampleProducts, countries as allCountries, categories } from '@/data/products';
import { regions } from '@/data/regions';
import type { ShopFilters } from './filters';

interface Props {
  filters: ShopFilters;
  onChange: (next: ShopFilters) => void;
  onClearAll: () => void;
  activeCount: number;
  priceMin: number;
  priceMax: number;
  className?: string;
}

const countBy = (key: 'region' | 'country' | 'category', value: string) =>
  sampleProducts.filter((p) => p[key] === value).length;

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

const divider = <div className="h-0.5 bg-surface-container-highest w-full" />;
const groupTitle = 'font-label-lg text-label-lg font-bold text-on-surface';
const optionLabel =
  'flex items-center gap-2 font-body-sm text-body-sm text-on-surface group-hover:text-primary';

export default function FilterSidebar({
  filters,
  onChange,
  onClearAll,
  activeCount,
  priceMin,
  priceMax,
  className = '',
}: Props) {
  const [countrySearch, setCountrySearch] = useState('');

  // Countries shown: only those in the chosen regions (or all), matching the mini search.
  const regionCountries = filters.regions.length
    ? regions.filter((r) => filters.regions.includes(r.slug)).flatMap((r) => r.countries)
    : null;
  const countryOptions = allCountries
    .filter((c) => c !== 'All')
    .filter((c) => !regionCountries || regionCountries.includes(c))
    .filter((c) => c.toLowerCase().includes(countrySearch.trim().toLowerCase()));

  const setRegions = (next: string[]) => {
    // Drop selected countries that no longer belong to a chosen region.
    const allowed = next.length
      ? regions.filter((r) => next.includes(r.slug)).flatMap((r) => r.countries)
      : null;
    onChange({
      ...filters,
      regions: next,
      countries: allowed ? filters.countries.filter((c) => allowed.includes(c)) : filters.countries,
    });
  };

  // Removable pills for everything currently applied.
  const pills: { label: string; remove: () => void }[] = [
    ...filters.regions.map((slug) => ({
      label: regions.find((r) => r.slug === slug)?.name ?? slug,
      remove: () => setRegions(filters.regions.filter((r) => r !== slug)),
    })),
    ...filters.countries.map((c) => ({
      label: c,
      remove: () => onChange({ ...filters, countries: filters.countries.filter((x) => x !== c) }),
    })),
    ...(filters.category !== 'All'
      ? [{ label: filters.category, remove: () => onChange({ ...filters, category: 'All' }) }]
      : []),
    ...(filters.maxPrice < priceMax
      ? [{ label: `Up to $${filters.maxPrice}`, remove: () => onChange({ ...filters, maxPrice: priceMax }) }]
      : []),
    ...(filters.search.trim()
      ? [{ label: `"${filters.search.trim()}"`, remove: () => onChange({ ...filters, search: '' }) }]
      : []),
  ];

  return (
    <aside
      className={`flex-col w-full lg:w-[300px] shrink-0 lg:sticky lg:top-28 space-y-space-md bg-surface-container-low p-space-lg rounded-2xl shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between pb-space-sm">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={22} className="text-primary-container" />
          <span className="font-headline-sm text-headline-sm text-on-surface">Filters</span>
        </div>
        {activeCount > 0 && (
          <button onClick={onClearAll} className="font-label-sm text-label-sm text-primary hover:underline font-bold whitespace-nowrap">
            Clear all ({activeCount})
          </button>
        )}
      </div>

      {pills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pb-space-sm">
          {pills.map((p) => (
            <span
              key={p.label}
              className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-secondary-fixed text-on-secondary-container font-label-sm text-label-sm"
            >
              {p.label}
              <button onClick={p.remove} aria-label={`Remove ${p.label}`} className="p-0.5 rounded-full hover:text-primary">
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}

      {divider}

      <fieldset className="flex flex-col gap-2">
        <legend className={`${groupTitle} mb-2`}>African Region</legend>
        <div className="space-y-1.5 pl-1">
          {regions.map((r) => (
            <label key={r.slug} className="flex items-center justify-between cursor-pointer group">
              <span className={optionLabel}>
                <input
                  type="checkbox"
                  checked={filters.regions.includes(r.slug)}
                  onChange={() => setRegions(toggle(filters.regions, r.slug))}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                {r.name}
              </span>
              <span className="font-label-sm text-label-sm text-outline">{countBy('region', r.slug)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {divider}

      <fieldset className="flex flex-col gap-2">
        <legend className={`${groupTitle} mb-2 w-full flex items-center justify-between`}>
          <span>Countries</span>
          <span className="font-label-sm text-label-sm text-primary">{countryOptions.length} shown</span>
        </legend>
        <div className="relative w-full">
          <Search size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
          <input
            type="search"
            value={countrySearch}
            onChange={(e) => setCountrySearch(e.target.value)}
            placeholder="Search countries…"
            aria-label="Search countries"
            className="w-full h-9 pl-8 pr-2 rounded-sm bg-surface-container-lowest font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="max-h-44 overflow-y-auto space-y-1.5 pl-1 pr-1 pt-1">
          {countryOptions.map((c) => (
            <label key={c} className="flex items-center justify-between cursor-pointer group">
              <span className={optionLabel}>
                <input
                  type="checkbox"
                  checked={filters.countries.includes(c)}
                  onChange={() => onChange({ ...filters, countries: toggle(filters.countries, c) })}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                {c}
              </span>
              <span className="font-label-sm text-label-sm text-outline">{countBy('country', c)}</span>
            </label>
          ))}
          {countryOptions.length === 0 && (
            <p className="font-body-sm text-body-sm text-outline">No matching countries.</p>
          )}
        </div>
      </fieldset>

      {divider}

      <fieldset className="flex flex-col gap-2">
        <legend className={`${groupTitle} mb-2`}>Category</legend>
        <div className="space-y-1.5 pl-1">
          {categories.map((c) => (
            <label key={c} className="flex items-center justify-between cursor-pointer group">
              <span className={optionLabel}>
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === c}
                  onChange={() => onChange({ ...filters, category: c })}
                  className="accent-primary cursor-pointer"
                />
                {c === 'All' ? 'All categories' : c}
              </span>
              <span className="font-label-sm text-label-sm text-outline">
                {c === 'All' ? sampleProducts.length : countBy('category', c)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {divider}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label htmlFor="max-price" className={groupTitle}>
            Max price (USD)
          </label>
          <span className="font-label-md text-label-md text-primary">${filters.maxPrice}</span>
        </div>
        <input
          id="max-price"
          type="range"
          min={priceMin}
          max={priceMax}
          step={5}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex justify-between font-label-sm text-label-sm text-outline">
          <span>${priceMin}</span>
          <span>${priceMax}</span>
        </div>
      </div>
    </aside>
  );
}
