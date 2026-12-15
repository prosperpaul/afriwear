'use client';

import { useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { closeCart } from '@/store/uiSlice';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from './CartSidebar';
import CheckoutHeader from './checkout/CheckoutHeader';
import WishlistSync from './wishlist/WishlistSync';

// Frame shared by every page: header, footer and the bag drawer.
// Checkout gets a simpler header and a slim footer so customers stay focused.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const cartOpen = useAppSelector((s) => s.ui.cartOpen);
  const isCheckout = usePathname() === '/checkout';
  const close = useCallback(() => dispatch(closeCart()), [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {isCheckout ? <CheckoutHeader /> : <Header />}
      <main className="flex-1">{children}</main>
      {isCheckout ? (
        <footer className="bg-surface-container-low">
          <div className="h-1 kente-strip" />
          <p className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-md font-label-sm text-label-sm text-on-surface-variant">
            © {new Date().getFullYear()} AfriWear. Authentic African traditional wear.
          </p>
        </footer>
      ) : (
        <Footer />
      )}
      {cartOpen && <CartSidebar onClose={close} />}
      <WishlistSync />
    </div>
  );
}
