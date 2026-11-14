'use client';

import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/store/store';
import { replaceCart } from '@/store/cartSlice';
import type { CartItem } from '@/types/product';

const BAG_KEY = 'afriwear-bag';

// One Redux store per browser session. Created lazily inside the component
// (not at module level) so server renders never share a store between requests.
export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore);

  // Keep the bag across page reloads: restore it after the first render (so
  // server and browser HTML match), then save it whenever it changes.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(BAG_KEY);
      if (saved) {
        const items = JSON.parse(saved) as CartItem[];
        if (Array.isArray(items) && items.every((i) => i && typeof i.lineId === 'string')) {
          store.dispatch(replaceCart(items));
        }
      }
    } catch {
      // Storage blocked or corrupted: start with an empty bag.
    }
    let last = store.getState().cart.items;
    return store.subscribe(() => {
      const items = store.getState().cart.items;
      if (items === last) return;
      last = items;
      try {
        localStorage.setItem(BAG_KEY, JSON.stringify(items));
      } catch {
        // Ignore: the bag still works for this visit.
      }
    });
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
