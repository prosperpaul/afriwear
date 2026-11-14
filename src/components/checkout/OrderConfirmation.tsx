'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, BadgeCheck, Check, ClipboardCopy, CreditCard, Fingerprint, Mail, MapPin, Phone,
  Printer, Ruler, Send, Share2, ShieldCheck, ShoppingBag, Sparkles, Truck,
} from 'lucide-react';
import { contactEmail, mailto } from '@/data/site';
import { regionForCountry } from '@/data/regions';
import { useAppDispatch } from '@/store/hooks';
import { clearCart } from '@/store/cartSlice';
import ProductImage from '../ProductImage';
import { deliveryOptions, loadOrder, paymentOptions, saveOrder, subtotalOf, type PlacedOrder } from './order';

const thanks = [
  { word: 'Medaase', lang: 'Akan · Ghana' },
  { word: 'Ẹ ṣé', lang: 'Yorùbá · Nigeria' },
  { word: 'Asante sana', lang: 'Kiswahili · East Africa' },
  { word: 'Merci', lang: 'Francophone Africa' },
  { word: 'Shukran', lang: 'Arabic · North Africa' },
  { word: 'Ngiyabonga', lang: 'isiZulu · South Africa' },
];

export default function OrderConfirmation() {
  const dispatch = useAppDispatch();
  // undefined = still reading storage; null = no recent order.
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);
  const [copied, setCopied] = useState<'ref' | 'order' | 'link' | null>(null);

  // Read the saved order after mount (sessionStorage only exists in the browser).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrder(loadOrder());
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(null), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  if (order === undefined) return <div className="min-h-[60vh]" />;

  if (order === null) {
    return (
      <div className="max-w-xl mx-auto px-margin-mobile py-space-xl text-center">
        <ShoppingBag size={48} className="mx-auto text-outline-variant" />
        <h1 className="font-headline-lg text-headline-lg text-on-surface mt-space-md">No recent order found</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
          If you&apos;ve already sent us your order, we&apos;ll be in touch by email. Questions? Write
          to <a className="text-primary underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
        <Link href="/shop" className="inline-flex items-center h-12 px-space-lg mt-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg">
          Browse the collection
        </Link>
      </div>
    );
  }

  const { ref, form, items, body, emailSent } = order;
  const subtotal = subtotalOf(items);
  const placed = new Date(order.placedAt);
  const placedLabel = placed.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  const emailHref = mailto(`AfriWear order ${ref}`, body);
  const delivery = deliveryOptions.find((d) => d.value === form.delivery);
  const payment = paymentOptions.find((p) => p.value === form.payment);
  const origins = [...new Set(items.map((i) => i.country))];
  const originsText = new Intl.ListFormat('en', { type: 'conjunction' }).format(origins);
  const featuredRegion = regionForCountry(items[0]?.country ?? '');

  const copy = async (what: 'ref' | 'order' | 'link', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
    } catch {
      // Clipboard blocked: nothing else to do.
    }
  };

  const markSent = () => {
    const updated = { ...order, emailSent: true };
    saveOrder(updated);
    setOrder(updated);
    dispatch(clearCart());
  };

  const share = async () => {
    const url = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'AfriWear', text: 'Authentic African traditional wear from all 54 countries', url });
        return;
      } catch {
        // Cancelled: fall back to copying.
      }
    }
    copy('link', url);
  };

  const stages = [
    {
      icon: Check,
      title: 'Order prepared',
      text: `Reference ${ref}, created ${placedLabel}.`,
      state: 'done' as const,
    },
    {
      icon: Send,
      title: 'Send us the email',
      text: emailSent
        ? `Sent to ${contactEmail}. Thank you!`
        : `Your email app opened with the order to ${contactEmail}. Press send to place it.`,
      state: emailSent ? ('done' as const) : ('active' as const),
    },
    {
      icon: Mail,
      title: 'We confirm the details',
      text: `We reply to ${form.email} to confirm sizes, delivery cost and timing.`,
      state: emailSent ? ('active' as const) : ('next' as const),
    },
    {
      icon: Truck,
      title: 'You pay, we ship',
      text: `Pay by ${payment?.label.toLowerCase()}, then your pieces are sent to ${form.country}.`,
      state: 'next' as const,
    },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-space-lg lg:py-space-xl flex flex-col gap-space-lg print:py-0">
      {/* Hero */}
      <section className="relative rounded-2xl bg-surface-container-low p-space-md md:p-space-xl shadow-sm overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface shadow-sm mb-space-md font-label-sm text-label-sm text-secondary uppercase tracking-widest">
            <Sparkles size={18} /> {emailSent ? 'Order sent' : 'Order prepared'}
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-space-sm">
            Medaase, {form.firstName}.
            <br className="hidden sm:inline" />{' '}
            {emailSent ? 'Your order is on its way to us.' : 'One last step: send your order.'}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-lg">
            {emailSent
              ? `Thank you for choosing pieces made by artisans in ${originsText}. We'll reply by email to confirm everything before you pay.`
              : 'Your email app should have opened with your order. Press send and it reaches us straight away. Nothing is charged until we confirm everything with you.'}
          </p>

          {!emailSent && (
            <div className="flex flex-col sm:flex-row gap-space-sm justify-center mb-space-lg print:hidden">
              <a
                href={emailHref}
                className="h-12 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md"
              >
                <Mail size={18} /> Open email to send
              </a>
              <button
                type="button"
                onClick={markSent}
                className="h-12 px-space-lg rounded-full bg-inverse-surface hover:bg-on-surface text-inverse-on-surface font-label-lg text-label-lg flex items-center justify-center gap-2"
              >
                <Check size={18} /> I&apos;ve sent it
              </button>
            </div>
          )}

          <ul className="flex flex-wrap items-center justify-center gap-space-xs md:gap-space-sm mb-space-lg">
            {thanks.map((t, i) => (
              <li
                key={t.word}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 ${
                  ['bg-secondary-container/20', 'bg-surface-container-highest/60', 'bg-tertiary-fixed/40'][i % 3]
                }`}
              >
                <span className="font-bold text-primary">{t.word}</span>
                <span className="text-on-surface-variant/70 text-[10px] uppercase">{t.lang}</span>
              </li>
            ))}
          </ul>

          <div className="w-full max-w-xl p-space-md rounded-2xl bg-surface shadow-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm text-left">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <Fingerprint size={20} />
              </div>
              <div>
                <div className="font-label-sm text-label-sm text-on-surface-variant/70">ORDER REFERENCE</div>
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-lg text-label-lg text-on-surface">{ref}</span>
                  <button
                    type="button"
                    onClick={() => copy('ref', ref)}
                    aria-label="Copy order reference"
                    className="w-8 h-8 flex items-center justify-center rounded-full text-outline hover:text-primary print:hidden"
                  >
                    {copied === 'ref' ? <Check size={16} /> : <ClipboardCopy size={16} />}
                  </button>
                </div>
              </div>
            </div>
            <span className="flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              <ShieldCheck size={15} /> No payment taken yet
            </span>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-2xl bg-surface-container p-space-md md:p-space-lg shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-lg">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">What happens now</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Four simple steps from order to your door.</p>
          </div>
          <span className="flex items-center gap-space-xs self-start md:self-auto px-3 py-1 rounded-full bg-surface font-label-sm text-label-sm text-primary shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {emailSent ? 'Waiting for our reply' : 'Waiting for your email'}
          </span>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-4 gap-space-md">
          {stages.map(({ icon: Icon, title, text, state }, i) => (
            <li
              key={title}
              aria-current={state === 'active' ? 'step' : undefined}
              className={`flex flex-col gap-space-xs p-space-md rounded-2xl ${
                state === 'active'
                  ? 'bg-surface-container-lowest shadow-md ring-2 ring-primary'
                  : state === 'done'
                    ? 'bg-surface shadow-sm'
                    : 'bg-surface/70 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    state === 'done'
                      ? 'bg-tertiary text-on-tertiary'
                      : state === 'active'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-highest text-on-surface-variant'
                  }`}
                >
                  <Icon size={18} />
                </span>
                <span
                  className={`font-label-sm text-label-sm ${
                    state === 'done' ? 'text-tertiary' : state === 'active' ? 'text-primary' : 'text-outline'
                  }`}
                >
                  {state === 'done' ? 'DONE' : state === 'active' ? 'NOW' : `STEP 0${i + 1}`}
                </span>
              </div>
              <h3 className={`font-headline-sm text-[16px] mt-space-xs ${state === 'next' ? 'text-on-surface/80' : 'text-on-surface'}`}>
                {title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{text}</p>
            </li>
          ))}
        </ol>
        {!emailSent && (
          <p className="mt-space-md font-body-sm text-body-sm text-on-surface-variant print:hidden">
            Email app didn&apos;t open?{' '}
            <button type="button" onClick={() => copy('order', `To: ${contactEmail}\nSubject: AfriWear order ${ref}\n\n${body}`)} className="text-primary underline">
              {copied === 'order' ? 'Copied!' : 'Copy your order'}
            </button>{' '}
            and email it to {contactEmail}.
          </p>
        )}
      </section>

      {/* Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-space-lg">
          {featuredRegion && (
            <section className="rounded-2xl bg-inverse-surface text-inverse-on-surface p-space-md md:p-space-lg shadow-md flex flex-col sm:flex-row items-center gap-space-lg overflow-hidden">
              <div className="relative w-full sm:w-40 aspect-[4/3] sm:aspect-[3/4] rounded-2xl overflow-hidden shrink-0">
                <Image src={featuredRegion.image} alt="" fill sizes="(min-width: 640px) 160px, 100vw" className="object-cover" />
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider flex items-center gap-1.5">
                  <BadgeCheck size={16} /> Made by artisans
                </span>
                <h2 className="font-headline-md text-headline-md text-surface mt-1">
                  From {originsText}
                </h2>
                <p className="font-body-sm text-body-sm text-surface-container-low mt-space-xs">
                  Your order supports makers in {origins.length === 1 ? origins[0] : `${origins.length} countries`}.
                  Artisans keep 80–85% of every sale, so your purchase helps keep these traditions alive.
                </p>
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <section className="p-space-md rounded-2xl bg-surface-container-low shadow-sm">
              <h2 className="flex items-center gap-1.5 font-label-sm text-label-sm text-primary uppercase tracking-wider mb-space-sm">
                <MapPin size={16} /> Delivery address
              </h2>
              <address className="not-italic font-body-sm text-body-sm text-on-surface-variant space-y-0.5">
                <p className="font-headline-sm text-[18px] text-on-surface">
                  {form.firstName} {form.lastName}
                </p>
                <p>{form.address1}</p>
                {form.address2 && <p>{form.address2}</p>}
                <p>{[form.city, form.state, form.postcode].filter(Boolean).join(', ')}</p>
                <p>{form.country}</p>
                <p className="flex items-center gap-1 pt-1">
                  <Phone size={14} /> {form.phone}
                </p>
              </address>
              <p className="mt-space-sm font-label-sm text-label-sm text-tertiary">{delivery?.label}</p>
            </section>
            <section className="p-space-md rounded-2xl bg-surface-container-low shadow-sm">
              <h2 className="flex items-center gap-1.5 font-label-sm text-label-sm text-primary uppercase tracking-wider mb-space-sm">
                <CreditCard size={16} /> Payment
              </h2>
              <p className="font-headline-sm text-[18px] text-on-surface">{payment?.label}</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{payment?.text}</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm">
                Nothing has been charged. We&apos;ll send payment details once your sizes and
                delivery cost are confirmed.
              </p>
            </section>
          </div>

          {form.notes.trim() && (
            <section className="p-space-md rounded-2xl bg-surface-container-low shadow-sm">
              <h2 className="font-label-sm text-label-sm text-primary uppercase tracking-wider mb-space-xs">Your notes</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant whitespace-pre-wrap">{form.notes.trim()}</p>
            </section>
          )}
        </div>

        <aside className="lg:col-span-5 flex flex-col gap-space-md">
          <section className="rounded-2xl bg-surface-container-low p-space-md md:p-space-lg shadow-sm">
            <div className="flex items-center justify-between mb-space-md">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Your pieces ({items.reduce((n, i) => n + i.quantity, 0)})</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                {ref}
              </span>
            </div>
            <ul className="space-y-space-md pb-space-md">
              {items.map((item) => (
                <li key={item.lineId} className="flex gap-space-md items-start">
                  <div className="w-16 h-20 rounded-[0.75rem] overflow-hidden bg-surface-container shrink-0">
                    <ProductImage src={item.image} name={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/shop/${item.slug}`} className="font-label-lg text-label-lg text-on-surface hover:text-primary truncate">
                        {item.name}
                      </Link>
                      <span className="font-label-lg text-label-lg text-primary shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                      Size: {item.size ?? 'to confirm'} · Qty {item.quantity}
                    </p>
                    <p className="font-label-sm text-label-sm text-outline mt-0.5">Made in {item.country}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-space-sm rounded bg-surface space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-on-surface">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery ({delivery?.label.toLowerCase()})</span>
                <span className="text-on-surface">To be confirmed</span>
              </div>
              <div className="pt-space-sm mt-space-xs border-t border-outline-variant/40 flex justify-between items-baseline">
                <span className="font-headline-sm text-[18px] text-on-surface">Order total</span>
                <span className="font-headline-md text-headline-md text-primary font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[12px]">Plus delivery. Prices in USD.</p>
            </div>
            <div className="flex flex-col gap-2 mt-space-md print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full h-11 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center justify-center gap-2 shadow-sm"
              >
                <Printer size={18} /> Print or save as PDF
              </button>
              <button
                type="button"
                onClick={() => copy('order', `To: ${contactEmail}\nSubject: AfriWear order ${ref}\n\n${body}`)}
                className="w-full h-11 rounded-full bg-surface hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center justify-center gap-2"
              >
                {copied === 'order' ? <Check size={18} /> : <ClipboardCopy size={18} />}
                {copied === 'order' ? 'Copied' : 'Copy order details'}
              </button>
            </div>
          </section>

          <section className="p-space-md rounded-2xl bg-tertiary-fixed/40 flex items-start gap-space-sm">
            <ShieldCheck size={22} className="text-tertiary shrink-0" />
            <div>
              <h2 className="font-label-lg text-label-lg text-on-surface">Pay only after we confirm</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                You&apos;ll see the full price including delivery before paying anything.
              </p>
            </div>
          </section>
        </aside>
      </div>

      {/* Next steps */}
      <section className="rounded-2xl bg-surface-container-high/60 p-space-md md:p-space-xl print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          <article className="p-space-md rounded-2xl bg-surface shadow-sm flex flex-col gap-space-sm">
            <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <Ruler size={20} />
            </span>
            <h3 className="font-headline-sm text-[18px] text-on-surface">Questions about fit?</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Send us your measurements or ask about sizing, and quote {ref} so we can match it to your order.
            </p>
            <a href={mailto(`Fit question for order ${ref}`)} className="font-label-md text-label-md text-primary flex items-center gap-1 hover:underline">
              Email us about sizing <ArrowRight size={16} />
            </a>
          </article>
          <article className="p-space-md rounded-2xl bg-surface shadow-sm flex flex-col gap-space-sm">
            <span className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
              <ShoppingBag size={20} />
            </span>
            <h3 className="font-headline-sm text-[18px] text-on-surface">Keep exploring</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Discover traditional wear from every region, from Kente and Agbada to Kaftans and Shweshwe.
            </p>
            <Link href="/shop" className="font-label-md text-label-md text-primary flex items-center gap-1 hover:underline">
              Browse the collection <ArrowRight size={16} />
            </Link>
          </article>
          <article className="p-space-md rounded-2xl bg-surface shadow-sm flex flex-col gap-space-sm">
            <span className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
              <Share2 size={20} />
            </span>
            <h3 className="font-headline-sm text-[18px] text-on-surface">Share AfriWear</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
              Know someone who&apos;d love authentic African traditional wear? Send them our way.
            </p>
            <button type="button" onClick={share} className="self-start font-label-md text-label-md text-primary flex items-center gap-1 hover:underline">
              {copied === 'link' ? 'Link copied!' : 'Share the site'} <ArrowRight size={16} />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
