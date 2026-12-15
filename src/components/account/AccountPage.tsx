'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, History, LayoutDashboard, Mail, MapPin, SlidersHorizontal, Store, User as UserIcon } from 'lucide-react';
import { accountsEnabled, getSupabase } from '@/lib/supabase/client';
import { contactEmail } from '@/data/site';
import { getProductBySlug, relatedProducts } from '@/data/products';
import type { Product } from '@/types/product';
import { useAppSelector } from '@/store/hooks';
import ProductImage from '../ProductImage';
import { loadOrderHistory, type PlacedOrder } from '../checkout/order';
import { displayName, initials, useUser } from './useUser';
import { addressLines, addressesOf } from './addresses';
import AddressesPanel from './AddressesPanel';
import { LatestOrder, NoOrders, OrderRow, OrdersNote } from './OrdersPanel';
import SettingsPanel from './SettingsPanel';
import WishlistView from '../wishlist/WishlistView';

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: History },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
] as const;
type Tab = (typeof tabs)[number]['id'];

const isTab = (s: string): s is Tab => tabs.some((t) => t.id === s);
const tabFromHash = (h: string): Tab | null => (h === 'details' ? 'settings' : isTab(h) ? h : null);

const featuredSlugs = ['ghana-kente-cloth', 'nigeria-agbada', 'ethiopia-habesha-kemis', 'senegal-grand-boubou'];

export default function AccountPage() {
  const router = useRouter();
  const { user, loading } = useUser();
  const bagCount = useAppSelector((s) => s.cart.items.reduce((n, i) => n + i.quantity, 0));
  const wishlistCount = useAppSelector((s) => s.wishlist.slugs.length);
  const [tab, setTab] = useState<Tab>('overview');
  const [orders, setOrders] = useState<PlacedOrder[]>([]);

  // Not signed in: send to the sign-in page.
  useEffect(() => {
    if (!loading && !user && accountsEnabled) router.replace('/account/sign-in');
  }, [loading, user, router]);

  // Orders on this device + the tab from the address (#orders etc.).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrders(loadOrderHistory());
    const fromHash = () => {
      const t = tabFromHash(window.location.hash.slice(1));
      if (t) setTab(t);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const choose = (t: Tab) => {
    setTab(t);
    history.replaceState(null, '', t === 'overview' ? window.location.pathname : `#${t}`);
  };

  if (!accountsEnabled) {
    return (
      <div className="max-w-xl mx-auto px-margin-mobile py-space-xl text-center">
        <UserIcon size={48} className="mx-auto text-outline-variant" />
        <h1 className="font-headline-lg text-headline-lg text-on-surface mt-space-md">Accounts are coming soon</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
          You can still shop and check out as normal; no account needed.
        </p>
        <Link href="/shop" className="inline-flex items-center h-12 px-space-lg mt-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg">
          Browse the collection
        </Link>
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-xl" aria-busy="true">
        <div className="h-40 rounded-2xl bg-surface-container-low animate-pulse" />
      </div>
    );
  }

  const name = displayName(user);
  const country = (user.user_metadata?.country as string | undefined)?.trim();
  const joined = new Date(user.created_at).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const addresses = addressesOf(user);
  const awaitingSend = orders.filter((o) => !o.emailSent).length;

  const lastItem = orders[0]?.items[0];
  const picks: Product[] = lastItem
    ? relatedProducts(lastItem, 3)
    : featuredSlugs.map(getProductBySlug).filter((p): p is Product => !!p).slice(0, 3);

  const signOut = async () => {
    await getSupabase()?.auth.signOut();
    router.replace('/');
  };

  const stats = [
    { label: 'Orders', value: orders.length, note: 'On this device' },
    { label: 'Wishlist', value: wishlistCount, note: wishlistCount ? 'Pieces saved' : 'Nothing saved yet', highlight: true },
    { label: 'In your bag', value: bagCount, note: bagCount ? 'Ready for checkout' : 'Bag is empty' },
    { label: 'Addresses', value: addresses.length, note: addresses.length ? 'Saved to account' : 'None saved yet', gold: true },
  ];

  return (
    <div className="flex flex-col w-full">
      <div className="kente-strip h-1.5" />
      <div className="max-w-[1440px] w-full mx-auto px-margin-mobile lg:px-margin py-space-lg lg:py-space-xl flex flex-col gap-space-lg lg:gap-space-xl">
        {/* Welcome banner */}
        <section className="relative bg-surface-container-low rounded-2xl p-space-md lg:p-space-lg shadow-sm overflow-hidden">
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-secondary-container/20 to-primary/10 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
            <div className="flex items-center gap-space-md min-w-0">
              <span className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-display-md text-headline-lg shadow-md ring-2 ring-primary/20 shrink-0">
                {initials(user)}
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                  Member since {joined}
                </span>
                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                  Akwaba, welcome back,{' '}
                  <span className="italic font-display-md text-primary">{name.split(' ')[0]}</span>
                </h1>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex flex-wrap items-center gap-2">
                  {country && (
                    <>
                      <span>{country}</span>
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-outline-variant" />
                    </>
                  )}
                  <span className="break-all">{user.email}</span>
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm bg-surface-container rounded-xl p-space-sm shadow-sm shrink-0">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className={`flex flex-col px-3 py-2 rounded-lg ${
                    s.highlight ? 'bg-surface-container-lowest shadow-sm' : s.gold ? 'bg-secondary-fixed text-on-secondary-fixed' : ''
                  }`}
                >
                  <dt className={`font-label-sm text-label-sm uppercase tracking-wider ${s.highlight ? 'text-primary' : s.gold ? '' : 'text-on-surface-variant'}`}>
                    {s.label}
                  </dt>
                  <dd className={`font-headline-sm text-headline-sm ${s.highlight ? 'text-primary' : s.gold ? '' : 'text-on-surface'}`}>
                    {s.value}
                  </dd>
                  <dd className={`font-label-sm text-label-sm ${s.highlight ? 'text-primary' : s.gold ? 'opacity-80' : 'text-outline'}`}>
                    {s.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Tabs */}
        <nav aria-label="Account sections" className="flex items-center gap-space-sm overflow-x-auto pb-2 -mx-margin-mobile px-margin-mobile lg:mx-0 lg:px-0">
          {tabs.map(({ id, label, icon: Icon }) => {
            const count =
              id === 'orders' ? orders.length : id === 'addresses' ? addresses.length : id === 'wishlist' ? wishlistCount : null;
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => choose(id)}
                aria-current={active ? 'page' : undefined}
                className={`px-space-md py-2.5 rounded-full font-label-md text-label-md whitespace-nowrap flex items-center gap-2 transition-colors ${
                  active
                    ? 'bg-inverse-surface text-surface shadow-sm'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                }`}
              >
                <Icon size={18} /> {label}
                {count ? ` (${count})` : ''}
              </button>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          <div className="lg:col-span-8 flex flex-col gap-space-lg lg:gap-space-xl min-w-0">
            {tab === 'overview' && (
              <>
                {awaitingSend > 0 && (
                  <p className="p-space-md rounded-xl bg-secondary-fixed text-on-secondary-fixed font-body-sm text-body-sm">
                    {awaitingSend === 1 ? 'One order hasn’t' : `${awaitingSend} orders haven’t`} been sent to us yet.
                    Open it and press send in your email app so we can confirm it.
                  </p>
                )}
                {orders[0] ? <LatestOrder order={orders[0]} /> : <NoOrders />}
                {orders.length > 1 && (
                  <section className="flex flex-col gap-space-md">
                    <div className="flex items-end justify-between gap-2">
                      <h2 className="font-headline-md text-headline-md text-on-surface">Earlier orders</h2>
                      <button onClick={() => choose('orders')} className="font-label-md text-label-md text-primary hover:underline">
                        See all
                      </button>
                    </div>
                    {orders.slice(1, 4).map((o) => (
                      <OrderRow key={o.ref} order={o} />
                    ))}
                  </section>
                )}
              </>
            )}

            {tab === 'orders' && (
              <section className="flex flex-col gap-space-md">
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Your orders</h2>
                  <OrdersNote />
                </div>
                {orders.length ? orders.map((o) => <OrderRow key={o.ref} order={o} />) : <NoOrders />}
              </section>
            )}

            {tab === 'addresses' && <AddressesPanel addresses={addresses} />}

            {tab === 'wishlist' && <WishlistView compact />}

            {tab === 'settings' && <SettingsPanel user={user} onSignOut={signOut} />}
          </div>

          {/* Side column */}
          <aside className="lg:col-span-4 flex flex-col gap-space-md">
            <section className="bg-primary-fixed rounded-2xl p-space-md lg:p-space-lg shadow-sm flex flex-col gap-space-sm">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">Need help?</span>
              <h2 className="font-headline-sm text-headline-sm text-on-primary-fixed">We&apos;re here for you</h2>
              <p className="font-body-sm text-body-sm text-on-primary-fixed-variant">
                Questions about sizing, an order or delivery to your country? Write to us and we&apos;ll
                reply by email.
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-space-xs h-11 px-space-md rounded-full bg-inverse-surface hover:bg-on-surface text-surface font-label-md text-label-md flex items-center justify-center gap-2"
              >
                <Mail size={18} /> Email AfriWear
              </a>
              <span className="font-label-sm text-label-sm text-on-primary-fixed-variant break-all text-center">{contactEmail}</span>
            </section>

            <section className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider flex items-center gap-2">
                  <MapPin size={18} className="text-primary" /> Delivery address
                </h2>
                <button onClick={() => choose('addresses')} className="font-label-sm text-label-sm text-primary hover:underline">
                  {addresses.length ? 'Manage' : '+ Add'}
                </button>
              </div>
              {addresses[0] ? (
                <div className="p-space-sm rounded-xl bg-surface-container-low">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface">{addresses[0].label}</span>
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">Default</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{addressLines(addresses[0]).join(', ')}</p>
                </div>
              ) : (
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Save an address and checkout fills it in for you.
                </p>
              )}
            </section>

            {picks.length > 0 && (
              <section className="bg-surface-container-low rounded-2xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                  {lastItem ? 'Goes well with your last order' : 'Ceremony favourites'}
                </span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Picked for you</h2>
                <ul className="flex flex-col gap-space-sm">
                  {picks.map((p) => (
                    <li key={p.id}>
                      <Link href={`/shop/${p.slug}`} className="flex items-center gap-space-sm p-2 rounded-xl bg-surface-container-lowest hover:shadow-md transition-shadow">
                        <span className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-surface-container">
                          <ProductImage src={p.image} name={p.name} className="w-full h-full object-cover" />
                        </span>
                        <span className="flex flex-col min-w-0">
                          <span className="font-label-md text-label-md text-on-surface truncate">{p.name}</span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{p.country}</span>
                          <span className="font-label-md text-label-md text-primary">${p.price}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="bg-inverse-surface text-inverse-on-surface rounded-2xl p-space-md shadow-sm">
              <h2 className="flex items-center gap-2 font-headline-sm text-headline-sm text-surface">
                <Store size={22} className="text-secondary-container" /> Are you an artisan?
              </h2>
              <p className="font-body-sm text-body-sm text-surface-container-low mt-space-xs">
                Sell your traditional wear on AfriWear and keep 80–85% of every sale.
              </p>
              <Link href="/sell" className="mt-space-sm inline-block font-label-md text-label-md text-secondary-container hover:underline">
                Learn about selling →
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
