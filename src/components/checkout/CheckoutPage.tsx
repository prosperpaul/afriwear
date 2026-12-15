'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BadgeCheck, Check, Mail, MessageCircleHeart, ShieldCheck, ShoppingBag } from 'lucide-react';
import { countries as africanCountries } from '@/data/products';
import { contactEmail, mailto } from '@/data/site';
import { useAppSelector } from '@/store/hooks';
import ProductImage from '../ProductImage';
import { useUser } from '../account/useUser';
import { defaultAddress } from '../account/addresses';
import { preferencesOf } from '../account/preferences';
import {
  deliveryOptions,
  emptyForm,
  newOrderReference,
  orderEmail,
  paymentOptions,
  saveOrder,
  subtotalOf,
  type CheckoutForm,
} from './order';

// Suggestions for the country box (any country can still be typed).
const diaspora = [
  'United Kingdom', 'United States', 'Canada', 'France', 'Germany', 'Ireland', 'Italy', 'Netherlands',
  'Belgium', 'Spain', 'Portugal', 'Sweden', 'Norway', 'Denmark', 'Switzerland', 'Australia',
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Brazil', 'Jamaica', 'Trinidad and Tobago', 'China', 'India',
];
const countrySuggestions = [...africanCountries.filter((c) => c !== 'All'), ...diaspora].sort((a, b) =>
  a.localeCompare(b),
);

const inputClass =
  'w-full h-12 rounded-full bg-surface-container-low px-space-md text-on-surface font-body-md text-body-md ' +
  'placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary';
const labelClass = 'block font-label-sm text-label-sm text-on-surface mb-1 uppercase tracking-wider';

function Field({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {optional && <span className="normal-case tracking-normal text-outline font-normal"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Step({ n, title, aside, children }: { n: string; title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="bg-surface-container-lowest rounded-lg p-space-md sm:p-space-lg shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-space-sm mb-space-md">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary font-label-md text-label-md">
            {n}
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">{title}</h2>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const items = useAppSelector((s) => s.cart.items);
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const { user } = useUser();

  // Signed-in customers: fill in what we already know (only empty fields).
  useEffect(() => {
    if (!user) return;
    const fullName = ((user.user_metadata?.full_name as string) ?? '').trim();
    const [first = '', ...rest] = fullName.split(/\s+/);
    const saved = defaultAddress(user);
    const prefs = preferencesOf(user);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((f) => ({
      ...f,
      email: f.email || user.email || '',
      firstName: f.firstName || saved?.firstName || first,
      lastName: f.lastName || saved?.lastName || rest.join(' '),
      country: f.country || saved?.country || ((user.user_metadata?.country as string) ?? ''),
      phone: f.phone || saved?.phone || '',
      address1: f.address1 || saved?.address1 || '',
      address2: f.address2 || saved?.address2 || '',
      city: f.city || saved?.city || '',
      state: f.state || saved?.state || '',
      postcode: f.postcode || saved?.postcode || '',
      updates: f.updates || prefs.news,
      currency: prefs.currency,
      contact: prefs.contact,
    }));
  }, [user]);

  const set = <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }));
  const text = (key: keyof CheckoutForm) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key, e.target.value as never),
  });

  const subtotal = subtotalOf(items);
  const itemCount = items.reduce((n, i) => n + i.quantity, 0);
  const hasMadeToMeasure = items.some((i) => i.size === 'Made to measure');
  const sizeToConfirm = items.some((i) => !i.size);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = newOrderReference();
    const body = orderEmail(ref, form, items);
    saveOrder({ ref, placedAt: new Date().toISOString(), form, items, body, emailSent: false });
    // Open the customer's email app with the order, then show the confirmation.
    window.location.href = mailto(`AfriWear order ${ref}`, body);
    router.push('/checkout/confirmation');
  };

  // ---------- Empty bag ----------
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-margin-mobile py-space-xl text-center">
        <ShoppingBag size={48} className="mx-auto text-outline-variant" />
        <h1 className="font-headline-lg text-headline-lg text-on-surface mt-space-md">Your bag is empty</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
          Add a piece or two, then come back here to place your order.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center h-12 px-space-lg mt-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg"
        >
          Browse the collection
        </Link>
      </div>
    );
  }

  // ---------- Checkout form ----------
  return (
    <form
      onSubmit={submit}
      className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-lg lg:py-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg xl:gap-space-xl items-start"
    >
      <div className="lg:col-span-7 flex flex-col gap-space-lg">
        <nav aria-label="Checkout steps" className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
          <span>Bag</span>
          <span>/</span>
          <span className="text-primary font-bold">Checkout</span>
          <span>/</span>
          <span className="text-outline-variant">Confirmation</span>
        </nav>

        <Step n="01" title="Contact">
          <div className="space-y-space-md">
            <Field label="Email address">
              <input type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} {...text('email')} />
            </Field>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.updates}
                onChange={(e) => set('updates', e.target.checked)}
                className="mt-1 w-4 h-4 accent-primary cursor-pointer"
              />
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Keep me updated about new pieces and artisan stories.
              </span>
            </label>
          </div>
        </Step>

        <Step n="02" title="Delivery address">
          <div className="space-y-space-md">
            <Field label="Country">
              <input
                required
                list="checkout-countries"
                autoComplete="country-name"
                placeholder="Start typing your country"
                className={inputClass}
                {...text('country')}
              />
              <datalist id="checkout-countries">
                {countrySuggestions.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <Field label="First name">
                <input required autoComplete="given-name" className={inputClass} {...text('firstName')} />
              </Field>
              <Field label="Last name">
                <input required autoComplete="family-name" className={inputClass} {...text('lastName')} />
              </Field>
            </div>
            <Field label="Street address">
              <input required autoComplete="address-line1" className={inputClass} {...text('address1')} />
            </Field>
            <Field label="Apartment, suite, etc." optional>
              <input autoComplete="address-line2" className={inputClass} {...text('address2')} />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
              <Field label="City / town">
                <input required autoComplete="address-level2" className={inputClass} {...text('city')} />
              </Field>
              <Field label="State / region" optional>
                <input autoComplete="address-level1" className={inputClass} {...text('state')} />
              </Field>
              <Field label="Postcode" optional>
                <input autoComplete="postal-code" className={inputClass} {...text('postcode')} />
              </Field>
            </div>
            <Field label="Phone / WhatsApp (with country code)">
              <input type="tel" required autoComplete="tel" placeholder="+44 7911 123456" className={inputClass} {...text('phone')} />
            </Field>
            <p className="font-body-sm text-body-sm text-outline -mt-space-xs">
              Used only to arrange your delivery.
            </p>
          </div>
        </Step>

        <Step
          n="03"
          title="Delivery speed"
          aside={<span className="font-label-sm text-label-sm text-tertiary">Cost confirmed by email</span>}
        >
          <div className="space-y-space-md">
            {deliveryOptions.map((o) => {
              const selected = form.delivery === o.value;
              return (
                <label
                  key={o.value}
                  className={`block p-space-md rounded cursor-pointer shadow-sm transition-colors ${
                    selected ? 'bg-surface-container-low ring-2 ring-primary-container' : 'bg-surface-container-lowest hover:bg-surface-container-low'
                  }`}
                >
                  <span className="flex items-start gap-space-sm">
                    <input
                      type="radio"
                      name="delivery"
                      checked={selected}
                      onChange={() => set('delivery', o.value)}
                      className="mt-1.5 w-4 h-4 accent-primary"
                    />
                    <span>
                      <span className="block font-headline-sm text-[20px] text-on-surface">{o.label}</span>
                      <span className="block font-body-sm text-body-sm text-on-surface-variant mt-1">{o.text}</span>
                    </span>
                  </span>
                </label>
              );
            })}
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Delivery prices and times depend on your country. We&apos;ll confirm the exact cost
              with you before you pay.
            </p>
          </div>
        </Step>

        <Step n="04" title="How would you like to pay?">
          <div className="flex items-start gap-3 p-space-md mb-space-md rounded bg-secondary-fixed/50">
            <ShieldCheck size={22} className="text-secondary shrink-0 mt-0.5" />
            <p className="font-body-sm text-body-sm text-on-surface">
              <strong>No payment is taken on this page.</strong> Pick how you&apos;d prefer to pay.
              Once we&apos;ve confirmed your order, we&apos;ll send you payment details for the
              options available in your country.
            </p>
          </div>
          <div role="radiogroup" aria-label="Preferred payment" className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            {paymentOptions.map((o) => {
              const selected = form.payment === o.value;
              return (
                <label
                  key={o.value}
                  className={`flex items-start gap-space-sm p-space-md rounded cursor-pointer transition-colors ${
                    selected ? 'bg-surface-container-low ring-2 ring-primary-container' : 'bg-surface-container-lowest shadow-sm hover:bg-surface-container-low'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={selected}
                    onChange={() => set('payment', o.value)}
                    className="mt-1 w-4 h-4 accent-primary"
                  />
                  <span>
                    <span className="block font-label-lg text-label-lg text-on-surface">{o.label}</span>
                    <span className="block font-body-sm text-body-sm text-on-surface-variant">{o.text}</span>
                  </span>
                </label>
              );
            })}
          </div>

          <div className="mt-space-lg">
            <Field label="Notes for us" optional>
              <textarea
                rows={4}
                placeholder={
                  hasMadeToMeasure
                    ? 'Your measurements (chest/bust, waist, hips, height) or a date you need it by…'
                    : 'Anything we should know, such as a date you need it by.'
                }
                className="w-full rounded bg-surface-container-low px-space-md py-3 text-on-surface font-body-md text-body-md placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
                {...text('notes')}
              />
            </Field>
            {(hasMadeToMeasure || sizeToConfirm) && (
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {hasMadeToMeasure
                  ? 'You have a made-to-measure piece: add your measurements here, or we’ll ask for them by email.'
                  : 'Some pieces have no size yet: add your sizes here, or we’ll ask by email.'}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-space-lg h-14 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-[18px] sm:text-headline-sm flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
          >
            <Mail size={22} className="text-secondary-container" /> Send my order: ${subtotal.toFixed(2)}
          </button>
          <p className="font-body-sm text-body-sm text-on-surface-variant text-center mt-space-sm">
            Opens your email app with your order to {contactEmail}. You pay only after we confirm.
          </p>
        </Step>
      </div>

      {/* Order summary */}
      <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-space-md">
        <div className="bg-surface-container-low rounded-lg p-space-md sm:p-space-lg shadow-sm">
          <div className="flex items-center justify-between pb-space-sm mb-space-md border-b border-surface-container-high">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Order summary</h2>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
            <Link href="/shop" className="font-label-sm text-label-sm text-primary hover:underline uppercase tracking-wider">
              Keep shopping
            </Link>
          </div>

          <ul className="space-y-space-md pb-space-md border-b border-surface-container-high">
            {items.map((item) => (
              <li key={item.lineId} className="flex gap-space-md items-start">
                <div className="relative w-20 h-24 rounded overflow-hidden bg-surface-container shrink-0 shadow-sm">
                  <ProductImage src={item.image} name={item.name} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 right-1 bg-surface-container-lowest/90 px-1.5 py-0.5 rounded-sm text-[10px] font-bold text-on-surface">
                    Qty {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline-sm text-body-lg text-on-surface font-bold truncate">{item.name}</h3>
                    <span className="font-label-lg text-label-lg text-on-surface shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <p className="font-label-sm text-label-sm text-secondary mt-0.5">{item.country}</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                    Size: {item.size ?? 'to confirm'}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="py-space-md border-b border-surface-container-high space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-body-md text-body-md text-on-surface">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-on-surface">Confirmed by email</span>
            </div>
          </div>
          <div className="pt-space-md flex justify-between items-baseline">
            <span className="font-headline-sm text-headline-sm text-on-surface">Order total</span>
            <span className="font-display-md text-headline-lg text-primary font-bold">${subtotal.toFixed(2)}</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Plus delivery, confirmed before you pay. Prices in USD.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-lg p-space-md border-l-4 border-secondary-container shadow-sm space-y-space-sm">
          <p className="flex items-center gap-2 font-headline-sm text-body-lg text-on-surface font-bold">
            <MessageCircleHeart size={22} className="text-secondary" /> How ordering works
          </p>
          <ol className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
            {[
              ['Send your order', 'it arrives with us by email.'],
              ['We confirm', 'sizes, delivery cost and timing with you.'],
              ['You pay', 'using your preferred method.'],
              ['We ship', 'your piece, made by verified artisans.'],
            ].map(([t, d]) => (
              <li key={t} className="flex items-start gap-2">
                <Check size={16} className="text-tertiary mt-0.5 shrink-0" />
                <span>
                  <strong>{t}:</strong> {d}
                </span>
              </li>
            ))}
          </ol>
          <a
            href={mailto('Question before ordering')}
            className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
          >
            <Mail size={14} /> Questions? Email us
          </a>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
            <BadgeCheck size={14} className="text-tertiary" /> Verified artisans
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
            <ShieldCheck size={14} className="text-tertiary" /> Pay only after we confirm
          </span>
        </div>
      </aside>
    </form>
  );
}
