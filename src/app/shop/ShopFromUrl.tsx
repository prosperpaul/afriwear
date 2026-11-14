'use client';

import { useSearchParams } from 'next/navigation';
import ShopPage from '@/components/shop/ShopPage';

// Remount the catalogue whenever the URL changes (e.g. a new header search),
// so its filters re-read the query string.
export default function ShopFromUrl() {
  const params = useSearchParams();
  return <ShopPage key={params.toString()} />;
}
