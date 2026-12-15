'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpDown, BadgeCheck, Check, Heart, HeartPlus, Ruler, Share2 } from 'lucide-react';
import { getProductBySlug } from '@/data/products';
import { regions } from '@/data/regions';
import type { Product } from '@/types/product';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addManyToWishlist } from '@/store/wishlistSlice';
import ProductImage from '../ProductImage';
import WishlistButton from './WishlistButton';

const regionColours: Record<string, string> = {
  west: '#c1440e',
  north: '#feb64e',
  east: '#4c5a38',
  central: '#432b1d',
  southern: '#8d7168',
};

const sorts = [
  { value: 'saved', label: 'Recently saved' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'country', label: 'Country A–Z' },
] as const;
type Sort = (typeof sorts)[number]['value'];

const toProducts = (slugs: string[]) =>
  slugs.map(getProductBySlug).filter((p): p is Product => !!p);

interface Props {
  // Set when viewing someone else's shared list (from a link).
  shared?: string[];
  // Inside the account page we use a smaller heading.
  compact?: boolean;
}

export default function WishlistView({ shared, compact }: Props) {
  const dispatch = useAppDispatch();
  const mine = useAppSelector((s) => s.wishlist.slugs);
  const [sort, setSort] = useState<Sort>('saved');
  const [copied, setCopied] = useState(false);
  // The wishlist is restored from the browser after the first render.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, []);

  const isShared = !!shared;
  const slugs = shared ?? mine;
  const products = useMemo(() => {
    const list = toProducts(slugs);
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'country') return [...list].sort((a, b) => a.country.localeCompare(b.country));
    return list;
  }, [slugs, sort]);

  const total = products.reduce((n, p) => n + p.price, 0);
  const missing = isShared ? products.filter((p) => !mine.includes(p.slug)) : [];

  const share = async () => {
    const url = `${window.location.origin}/wishlist?items=${mine.join(',')}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'My AfriWear wishlist', url });
        return;
      }
    } catch {
      // Cancelled: fall back to copying.
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link to share your wishlist:', url);
    }
  };

  if (!ready) return <div className="min-h-[40vh]" aria-busy="true" />;

  return (
    <div className="flex flex-col gap-space-lg">
      {/* Heading */}
      <section className="bg-surface-container-low rounded-2xl p-space-md lg:p-space-lg shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div className="max-w-xl">
          <span className="flex items-center gap-2 font-label-sm text-label-sm text-primary uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            {isShared ? 'Shared with you' : 'Saved for later'}
          </span>
          {compact ? (
            <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
              {isShared ? 'A wishlist shared with you' : 'Your wishlist'}
            </h2>
          ) : (
            <h1 className="font-display-md-mobile text-display-md-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-1">
              {isShared ? 'A wishlist shared with you' : 'Your wishlist'}
            </h1>
          )}
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {products.length === 0
              ? 'Tap the heart on any piece to save it here.'
              : `${products.length} ${products.length === 1 ? 'piece' : 'pieces'} from ${
                  new Set(products.map((p) => p.country)).size
                } ${new Set(products.map((p) => p.country)).size === 1 ? 'country' : 'countries'}, worth $${total.toLocaleString('en-US')} together.`}
          </p>
        </div>
        {products.length > 0 && (
          <div className="flex flex-wrap items-center gap-space-sm">
            <label className="relative flex items-center">
              <ArrowUpDown size={16} className="absolute left-3 text-on-surface-variant pointer-events-none" />
              <span className="sr-only">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-10 pl-9 pr-4 rounded-full bg-surface-container-lowest font-label-md text-label-md text-on-surface shadow-sm focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            {isShared ? (
              missing.length > 0 && (
                <button
                  onClick={() => dispatch(addManyToWishlist(missing.map((p) => p.slug)))}
                  className="h-10 px-space-md rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-2 shadow-sm"
                >
                  <HeartPlus size={17} /> Save all to my wishlist
                </button>
              )
            ) : (
              <button
                onClick={share}
                className="h-10 px-space-md rounded-full bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-2 shadow-sm"
              >
                {copied ? <Check size={17} className="text-tertiary" /> : <Share2 size={17} />}
                {copied ? 'Link copied' : 'Share list'}
              </button>
            )}
          </div>
        )}
      </section>

      {products.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-space-xl shadow-sm text-center flex flex-col items-center gap-space-sm">
          <Heart size={44} className="text-outline-variant" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Nothing saved yet</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Save pieces you love while you browse, and come back when you&apos;re ready.
            {' '}Signed-in customers see their wishlist on every device.
          </p>
          <Link
            href="/shop"
            className="mt-space-sm h-11 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md inline-flex items-center"
          >
            Browse the collection
          </Link>
        </div>
      ) : (
        <>
          <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-space-md ${compact ? 'xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'}`}>
            {products.map((p) => (
              <WishlistCard key={p.slug} product={p} />
            ))}
          </ul>
          <RegionFootprint products={products} />
        </>
      )}
    </div>
  );
}

function WishlistCard({ product }: { product: Product }) {
  const href = `/shop/${product.slug}`;
  return (
    <li className="group flex flex-col bg-surface-container-low rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
      <Link href={href} className="relative block aspect-[3/4] overflow-hidden bg-surface-container" tabIndex={-1}>
        <ProductImage
          src={product.image}
          name={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
          <BadgeCheck size={14} className="text-secondary-container" /> {product.country}
        </span>
        <WishlistButton slug={product.slug} name={product.name} className="absolute top-3 right-3" />
      </Link>
      <div className="p-space-md flex flex-col flex-1 gap-space-sm">
        <div className="flex items-start justify-between gap-2">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
            {regions.find((r) => r.slug === product.region)?.name ?? product.category}
          </span>
          <span className="font-headline-sm text-headline-sm text-primary">${product.price}</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-2">
          <Link href={href} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{product.description}</p>
        <Link
          href={`${href}#size-picker`}
          className="mt-auto h-11 px-space-md rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Ruler size={17} /> Choose size and add to bag
        </Link>
      </div>
    </li>
  );
}

function RegionFootprint({ products }: { products: Product[] }) {
  const counts = regions
    .map((r) => ({ ...r, count: products.filter((p) => p.region === r.slug).length }))
    .filter((r) => r.count > 0);
  const total = products.length;
  // Each slice runs from the running total before it to the running total after it.
  const stops = counts
    .map((r, i) => {
      const before = counts.slice(0, i).reduce((n, c) => n + c.count, 0);
      const from = (before / total) * 360;
      const to = ((before + r.count) / total) * 360;
      return `${regionColours[r.slug]} ${from}deg ${to}deg`;
    })
    .join(', ');

  return (
    <section className="bg-surface-container-low rounded-2xl p-space-md lg:p-space-lg shadow-sm grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
      <div className="md:col-span-7">
        <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Where your pieces come from</span>
        <h2 className="font-headline-md text-headline-md text-on-surface mt-1">Your Africa, by region</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 max-w-lg">
          Every piece is a tradition from a real place. Here&apos;s the spread of what you&apos;ve
          saved. Curious about somewhere new?{' '}
          <Link href="/#regions" className="text-primary underline">Explore the regions</Link>.
        </p>
      </div>
      <div className="md:col-span-5 flex items-center gap-space-lg bg-surface-container-lowest rounded-2xl p-space-md shadow-sm">
        <div
          className="relative w-28 h-28 rounded-full shrink-0"
          style={{ background: `conic-gradient(${stops})` }}
          role="img"
          aria-label={counts.map((r) => `${r.name}: ${r.count}`).join(', ')}
        >
          <div className="absolute inset-3 rounded-full bg-surface-container-lowest flex flex-col items-center justify-center">
            <span className="font-headline-sm text-headline-sm text-on-surface leading-none">{total}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">{total === 1 ? 'piece' : 'pieces'}</span>
          </div>
        </div>
        <ul className="flex-1 flex flex-col gap-1.5 min-w-0">
          {counts.map((r) => (
            <li key={r.slug} className="flex items-center justify-between gap-2 font-label-sm text-label-sm text-on-surface">
              <span className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: regionColours[r.slug] }} />
                <span className="truncate">{r.name}</span>
              </span>
              <span className="text-on-surface-variant">{Math.round((r.count / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
