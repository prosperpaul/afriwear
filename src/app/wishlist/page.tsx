import type { Metadata } from 'next';
import { Suspense } from 'react';
import WishlistFromUrl from './WishlistFromUrl';

export const metadata: Metadata = {
  title: 'Wishlist | AfriWear',
  description: 'Pieces you have saved on AfriWear.',
  robots: { index: false },
};

export default function Wishlist() {
  return (
    <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-lg lg:py-space-xl">
      <Suspense fallback={<div className="min-h-[40vh]" />}>
        <WishlistFromUrl />
      </Suspense>
    </div>
  );
}
