'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Globe2, Search, ShoppingBag, SlidersHorizontal, Shirt, X } from 'lucide-react';
import { sampleProducts, categories, countries } from '@/data/products';
import { regions } from '@/data/regions';
import { mailto } from '@/data/site';
import { useAppDispatch } from '@/store/hooks';
import { openCart } from '@/store/uiSlice';
import type { Product } from '@/types/product';
import FilterSidebar from './FilterSidebar';
import ShopProductCard from './ShopProductCard';
import Pagination from './Pagination';
import { applyFilters, sortOptions, type ShopFilters, type SortKey } from './filters';

const PAGE_SIZE = 12;
const prices = sampleProducts.map((p) => p.price);
const PRICE_MIN = Math.floor(Math.min(...prices) / 5) * 5;
const PRICE_MAX = Math.ceil(Math.max(...prices) / 5) * 5;
const popular = ['Kente Cloth', 'Agbada', 'Kaftan', 'Habesha Kemis', 'Bazin Riche'];

const emptyFilters: ShopFilters = {
  search: '',
  regions: [],
  countries: [],
  category: 'All',
  maxPrice: PRICE_MAX,
};

// Initial filters can come from the URL: /shop?q=kente, ?region=west, ?category=Women
function filtersFromUrl(params: URLSearchParams): ShopFilters {
  const region = params.get('region');
  const category = params.get('category');
  return {
    ...emptyFilters,
    search: params.get('q') ?? '',
    regions: regions.some((r) => r.slug === region) ? [region!] : [],
    category: category && categories.includes(category) ? category : 'All',
  };
}

export default function ShopPage() {
  const params = useSearchParams();
  const dispatch = useAppDispatch();
  const gridTop = useRef<HTMLDivElement>(null);

  const [filters, setFiltersState] = useState<ShopFilters>(() =>
    filtersFromUrl(new URLSearchParams(params.toString())),
  );
  const [searchDraft, setSearchDraft] = useState(filters.search);
  const [sort, setSort] = useState<SortKey>('featured');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [toast, setToast] = useState<Product | null>(null);

  // Any filter change goes back to page 1.
  const setFilters = (next: ShopFilters) => {
    setFiltersState(next);
    setPage(1);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const results = applyFilters(sampleProducts, filters, sort);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = results.length ? (current - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(current * PAGE_SIZE, results.length);

  const activeCount =
    filters.regions.length +
    filters.countries.length +
    (filters.category !== 'All' ? 1 : 0) +
    (filters.maxPrice < PRICE_MAX ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  const singleRegion =
    filters.regions.length === 1 ? regions.find((r) => r.slug === filters.regions[0]) : undefined;

  const goToPage = (p: number) => {
    setPage(p);
    gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, search: searchDraft });
  };

  const quickSearch = (term: string) => {
    setSearchDraft(term);
    setFilters({ ...filters, search: term });
  };

  const clearAll = () => {
    setSearchDraft('');
    setFilters(emptyFilters);
  };


  return (
    <>
      {/* Page header + search */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-space-lg pb-space-md">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-space-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="text-outline-variant">/</span>
          <span className={singleRegion ? '' : 'text-primary font-bold'}>Shop</span>
          {singleRegion && (
            <>
              <span className="text-outline-variant">/</span>
              <span className="text-primary font-bold">{singleRegion.name}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-lg">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-container font-label-sm text-label-sm uppercase tracking-widest mb-space-xs">
              {singleRegion ? `${singleRegion.countries.length} countries` : 'The full collection'}
            </span>
            <h1 className="font-display-lg text-headline-lg lg:text-display-lg text-on-surface tracking-tight">
              {singleRegion ? singleRegion.name : 'The'}{' '}
              <span className="italic font-normal text-primary-container">Collection</span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl">
              {singleRegion
                ? singleRegion.blurb
                : `${sampleProducts.length} traditional pieces from all ${countries.length - 1} African countries, each with the story of where it comes from.`}
            </p>
          </div>
          {!singleRegion && (
          <div className="flex items-center gap-space-sm self-start lg:self-auto bg-surface-container-high px-space-md py-space-sm rounded-2xl shadow-sm">
            <Globe2 size={28} className="text-primary" />
            <div>
              <div className="font-label-lg text-label-lg font-bold text-on-surface">
                {countries.length - 1} countries
              </div>
              <div className="font-label-sm text-label-sm text-outline">{regions.length} regions of Africa</div>
            </div>
          </div>
          )}
        </div>

        <div className="w-full bg-surface-container-low p-space-md lg:p-space-lg rounded-2xl shadow-sm flex flex-col gap-space-md">
          <form onSubmit={submitSearch} role="search" className="relative w-full">
            <Search size={22} className="absolute left-space-md top-1/2 -translate-y-1/2 text-primary-container pointer-events-none" />
            <input
              type="search"
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search for a dashiki, kente, agbada, boubou, kaftan…"
              aria-label="Search the collection"
              className="w-full h-14 pl-14 pr-32 bg-surface-container-lowest rounded-full font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container shadow-sm"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-space-md rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center gap-1"
            >
              Search <ArrowRight size={16} />
            </button>
          </form>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label-sm text-label-sm text-outline font-bold uppercase tracking-wider mr-1">
              Popular:
            </span>
            {popular.map((term) => (
              <button
                key={term}
                onClick={() => quickSearch(term)}
                className="px-3 py-1.5 rounded-full bg-surface-container-highest hover:bg-secondary-fixed text-on-surface font-label-sm text-label-sm transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 kente-strip my-2" />

      {/* Catalogue */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-lg">
        <div ref={gridTop} className="scroll-mt-28 w-full flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-lg">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
              className="lg:hidden flex items-center gap-2 h-11 px-space-md rounded-full bg-primary-container text-on-primary font-label-md text-label-md shadow-md"
            >
              <SlidersHorizontal size={18} />
              {showFilters ? 'Hide filters' : 'Filters'}
              {activeCount > 0 && ` (${activeCount})`}
            </button>
            <p className="font-body-md text-body-md text-on-surface">
              {results.length > 0 ? (
                <>
                  Showing <span className="font-bold text-primary">{from}–{to}</span> of{' '}
                  <span className="font-bold">{results.length}</span> pieces
                </>
              ) : (
                'No pieces found'
              )}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low px-space-md h-11 rounded-full shadow-sm self-start md:self-auto">
            <label htmlFor="sort" className="font-label-sm text-label-sm text-outline font-bold uppercase tracking-wider">
              Sort by:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setPage(1);
              }}
              className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer pr-2"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-space-xl items-start">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onClearAll={clearAll}
            activeCount={activeCount}
            priceMin={PRICE_MIN}
            priceMax={PRICE_MAX}
            className={showFilters ? 'flex' : 'hidden lg:flex'}
          />

          <div className="flex-1 w-full flex flex-col gap-space-xl">
            {visible.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-lg w-full">
                {visible.map((p) => (
                  <ShopProductCard key={p.id} product={p} onAdded={setToast} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center text-center bg-surface-container-low p-space-xl rounded-lg shadow-sm">
                <div className="w-20 h-20 rounded-full bg-surface-container-highest flex items-center justify-center mb-space-md text-primary-container">
                  <Shirt size={40} />
                </div>
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                  No matching pieces
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                  Nothing matches these filters
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-2">
                  {filters.search.trim() ? (
                    <>
                      We couldn&apos;t find anything for{' '}
                      <span className="font-semibold text-on-surface">&ldquo;{filters.search.trim()}&rdquo;</span>{' '}
                      with your current filters.
                    </>
                  ) : (
                    'Try removing a filter or widening the price range.'
                  )}{' '}
                  Looking for something specific? Ask us and we&apos;ll try to find a maker.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-space-lg">
                  <button
                    onClick={clearAll}
                    className="h-11 px-space-lg rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors shadow-sm"
                  >
                    Reset all filters
                  </button>
                  <a
                    href={mailto('Request for a piece', `I'm looking for: ${filters.search.trim()}`)}
                    className="inline-flex items-center h-11 px-space-lg rounded-full bg-surface-container-highest hover:bg-secondary-fixed text-on-surface font-label-md text-label-md transition-colors"
                  >
                    Request a piece
                  </a>
                </div>
              </div>
            )}

            <Pagination page={current} pageCount={pageCount} total={results.length} onPage={goToPage} />
          </div>
        </div>
      </section>

      {/* "Added to bag" notice */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:w-[26rem] z-50 bg-inverse-surface text-inverse-on-surface p-space-md rounded shadow-xl flex items-center gap-space-md"
        >
          <div className="w-11 h-11 rounded-full bg-primary-container flex items-center justify-center shrink-0">
            <ShoppingBag size={20} className="text-on-primary-container" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-label-lg text-label-lg">Added to bag</p>
            <p className="font-body-sm text-body-sm text-inverse-on-surface/80 truncate">
              {toast.name} · {toast.country}
            </p>
          </div>
          <button
            onClick={() => {
              setToast(null);
              dispatch(openCart());
            }}
            className="h-9 px-space-md rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md shrink-0"
          >
            View bag
          </button>
          <button onClick={() => setToast(null)} aria-label="Dismiss" className="p-1 text-inverse-on-surface/70 hover:text-inverse-on-surface">
            <X size={18} />
          </button>
        </div>
      )}
    </>
  );
}
