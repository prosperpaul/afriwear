import { Suspense } from 'react';
import type { Metadata } from 'next';
import ShopFromUrl from './ShopFromUrl';

export const metadata: Metadata = {
  title: 'Shop the Collection | AfriWear',
  description:
    'Browse authentic African traditional wear from all 54 countries. Filter by region, country, category and price.',
};

export default function ShopPage() {
  return (
    // useSearchParams needs a Suspense boundary so the page can still be prerendered.
    <Suspense>
      <ShopFromUrl />
    </Suspense>
  );
}
