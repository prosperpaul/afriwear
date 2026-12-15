'use client';

import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type RootState } from '@/store/store';
import { replaceCart } from '@/store/cartSlice';
import { replaceWishlist } from '@/store/wishlistSlice';
import { getProductBySlug } from '@/data/products';
import type { CartItem } from '@/types/product';

const BAG_KEY = 'afriwear-bag';
const WISHLIST_KEY = 'afriwear-wishlist';

function read<T>(key: string, valid: (v: unknown) => v is T): T | null {
  try {
    const raw = localStorage.getItem(key);
    const value: unknown = raw ? JSON.parse(raw) : null;
    return valid(value) ? value : null;
  } catch {
    return null; // Storage blocked or corrupted.
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore: everything still works for this visit.
  }
}

const isBag = (v: unknown): v is CartItem[] =>
  Array.isArray(v) && v.every((i) => i && typeof i.lineId === 'string');
const isSlugList = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === 'string');

// One Redux store per browser session. Created lazily inside the component
// (not at module level) so server renders never share a store between requests.
export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore);

  // Keep the bag and wishlist across page reloads: restore them after the
  // first render (so server and browser HTML match), then save on change.
  useEffect(() => {
    const bag = read(BAG_KEY, isBag);
    if (bag) store.dispatch(replaceCart(bag));
    const wishlist = read(WISHLIST_KEY, isSlugList);
    if (wishlist) store.dispatch(replaceWishlist(wishlist.filter((s) => getProductBySlug(s))));

    let last: RootState = store.getState();
    return store.subscribe(() => {
      const now = store.getState();
      if (now.cart.items !== last.cart.items) write(BAG_KEY, now.cart.items);
      if (now.wishlist.slugs !== last.wishlist.slugs) write(WISHLIST_KEY, now.wishlist.slugs);
      last = now;
    });
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
