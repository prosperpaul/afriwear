'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { openCart } from '@/store/uiSlice';
import { accountsEnabled } from '@/lib/supabase/client';
import { initials, useUser } from './account/useUser';

const navItems = [
  { label: 'Shop', href: '/shop' },
  { label: 'Regions', href: '/#regions' },
  { label: 'Stories', href: '/#stories' },
  { label: 'Sell on AfriWear', href: '/sell' },
];

export default function Header() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  const { user } = useUser();
  const cartItemCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const wishlistCount = useAppSelector((state) => state.wishlist.slugs.length);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setMenuOpen(false);
  };

  const searchBox = (
    <form onSubmit={search} role="search" className="relative flex items-center w-full">
      <Search size={18} className="absolute left-space-md text-on-surface-variant pointer-events-none" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search kente, agbada, boubou…"
        aria-label="Search the collection"
        className="w-full h-11 pl-11 pr-space-md bg-surface-container-low rounded-full font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary-container transition-all"
      />
    </form>
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(43,22,10,0.05)]">
      <div className="h-20 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-lg">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden w-11 h-11 -ml-space-sm flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link
            href="/"
            className="flex items-center gap-1 px-space-md py-1.5 rounded-full bg-inverse-surface shadow-sm"
            aria-label="AfriWear home"
          >
            <span className="font-headline-sm text-headline-sm tracking-tight text-surface-container-lowest font-medium">
              Afri
            </span>
            <span className="font-headline-sm text-headline-sm tracking-tight text-secondary-container font-bold">
              Wear
            </span>
          </Link>
          <nav className="hidden xl:flex items-center gap-space-lg">
            {navItems.map(({ label, href }) => {
              const active = href === pathname;
              return (
                <Link
                  key={label}
                  href={href}
                  className={
                    active
                      ? 'font-label-lg text-label-lg text-primary underline underline-offset-8 decoration-2 decoration-primary-container'
                      : 'font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors'
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:flex flex-1 max-w-md">{searchBox}</div>

        <div className="flex items-center gap-space-xs sm:gap-space-sm">
          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
          >
            <Heart size={22} className={pathname === '/wishlist' ? 'fill-primary text-primary' : ''} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label-sm text-[10px] flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          {accountsEnabled && (
            <Link
              href={user ? '/account' : '/account/sign-in'}
              aria-label={user ? 'Your account' : 'Sign in'}
              className="flex items-center gap-2 h-11 pl-1 pr-1 sm:pr-space-md rounded-full hover:bg-surface-container-high transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md text-label-md">
                {user ? initials(user) : <UserRound size={18} />}
              </span>
              <span className="hidden sm:inline font-label-md text-label-md text-on-surface">
                {user ? 'Account' : 'Sign in'}
              </span>
            </Link>
          )}
          <button
            onClick={() => dispatch(openCart())}
            className="flex items-center gap-2 h-11 px-space-md bg-surface-container-high hover:bg-surface-container-highest rounded-full transition-colors"
            aria-label={`Open shopping bag (${cartItemCount} items)`}
          >
            <ShoppingBag size={20} className="text-primary" />
            <span className="font-label-sm text-label-sm text-primary">{cartItemCount}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="xl:hidden border-t border-outline-variant/40 bg-surface px-margin-mobile lg:px-margin py-space-md space-y-space-md">
          <div className="md:hidden">{searchBox}</div>
          <nav className="flex flex-col">
            {navItems.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="py-space-sm font-label-lg text-label-lg text-on-surface hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="h-1 kente-strip" />
    </header>
  );
}
