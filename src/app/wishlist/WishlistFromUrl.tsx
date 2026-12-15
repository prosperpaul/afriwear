'use client';

import { useSearchParams } from 'next/navigation';
import WishlistView from '@/components/wishlist/WishlistView';

// /wishlist shows your own list; /wishlist?items=a,b shows a list someone shared.
export default function WishlistFromUrl() {
  const items = useSearchParams().get('items');
  const shared = items ? items.split(',').filter(Boolean).slice(0, 100) : undefined;
  return <WishlistView shared={shared} />;
}
