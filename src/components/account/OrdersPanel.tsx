'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, Mail, MessageCircle, Package, Receipt, Send, ShoppingBag, Truck } from 'lucide-react';
import { contactEmail, mailto } from '@/data/site';
import ProductImage from '../ProductImage';
import { deliveryOptions, paymentOptions, showOrder, subtotalOf, type PlacedOrder } from '../checkout/order';

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const dateLabel = (iso: string) => new Date(iso).toLocaleDateString(undefined, { dateStyle: 'medium' });

function orderTitle(order: PlacedOrder): string {
  const [first, ...rest] = order.items;
  if (!first) return 'Order';
  return rest.length ? `${first.name} + ${rest.length} more` : first.name;
}

const askHref = (order: PlacedOrder) =>
  mailto(`Question about AfriWear order ${order.ref}`, `Hello AfriWear,\n\nI have a question about my order ${order.ref}:\n\n`);

function StatusChip({ order }: { order: PlacedOrder }) {
  return order.emailSent ? (
    <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm flex items-center gap-1">
      <Send size={12} /> Sent to AfriWear
    </span>
  ) : (
    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
      Not sent yet
    </span>
  );
}

// Open an order on the confirmation page (which reads the "current" order).
function useOpenOrder() {
  const router = useRouter();
  return (order: PlacedOrder) => {
    showOrder(order);
    router.push('/checkout/confirmation');
  };
}

export function LatestOrder({ order }: { order: PlacedOrder }) {
  const open = useOpenOrder();
  const first = order.items[0];
  const pieces = order.items.reduce((n, i) => n + i.quantity, 0);
  const origins = [...new Set(order.items.map((i) => i.country))].join(', ');
  const delivery = deliveryOptions.find((d) => d.value === order.form.delivery)?.label;
  const payment = paymentOptions.find((p) => p.value === order.form.payment)?.label;

  const steps = [
    { icon: Check, title: 'Order prepared', text: dateLabel(order.placedAt), state: 'done' as const },
    {
      icon: Send,
      title: 'Sent to AfriWear',
      text: order.emailSent ? `Emailed to ${contactEmail}` : 'Open it and press send in your email app',
      state: order.emailSent ? ('done' as const) : ('active' as const),
    },
    {
      icon: Mail,
      title: 'We confirm by email',
      text: `Sizes, delivery cost and timing, sent to ${order.form.email}`,
      state: order.emailSent ? ('active' as const) : ('next' as const),
    },
    {
      icon: Truck,
      title: 'You pay, we ship',
      text: `${payment ?? 'Payment'}, then ${delivery?.toLowerCase() ?? 'delivery'} to ${order.form.country}`,
      state: 'next' as const,
    },
  ];

  return (
    <article className="bg-surface-container-lowest rounded-2xl p-space-md lg:p-space-lg shadow-md flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-space-sm border-b border-outline-variant/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse motion-reduce:animate-none" />
            <span className="font-label-sm text-label-sm text-primary tracking-widest uppercase">Your latest order</span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface pt-1">
            {order.ref} · {orderTitle(order)}
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">From {origins}</p>
        </div>
        <div className="sm:text-right">
          <span className="font-label-sm text-label-sm text-outline block uppercase">Subtotal</span>
          <span className="font-headline-sm text-headline-sm text-on-surface">{money(subtotalOf(order.items))}</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant block">Delivery confirmed by email</span>
        </div>
      </div>

      {first && (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-space-md bg-surface-container-low rounded-xl p-space-md items-center">
          <div className="sm:col-span-4 h-48 sm:h-40 rounded-lg overflow-hidden relative shadow-sm">
            <ProductImage src={first.image} name={first.name} className="w-full h-full object-cover" />
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-inverse-surface/80 text-surface font-label-sm text-label-sm">
              {first.country}
            </span>
          </div>
          <div className="sm:col-span-8 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-on-tertiary-container font-label-sm text-label-sm">
                {pieces} {pieces === 1 ? 'piece' : 'pieces'}
              </span>
              <StatusChip order={order} />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{first.name}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{first.description}</p>
            <p className="font-label-md text-label-md text-secondary pt-2 border-t border-outline-variant/30">
              Size {first.size ?? 'to confirm'} · Qty {first.quantity}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-space-md">
        <h4 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider flex items-center gap-2">
          <Package size={18} className="text-primary" /> Where your order is
        </h4>
        <ol className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map(({ icon: Icon, title, text, state }) => (
            <li
              key={title}
              className={`flex flex-col gap-2 p-3 rounded-xl ${
                state === 'active'
                  ? 'bg-surface-container-high ring-2 ring-primary/40 shadow-sm'
                  : state === 'next'
                    ? 'bg-surface-container-low opacity-75'
                    : 'bg-surface-container-low'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                    state === 'done'
                      ? 'bg-tertiary text-on-tertiary'
                      : state === 'active'
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-outline-variant/40 text-on-surface-variant'
                  }`}
                >
                  <Icon size={16} />
                </span>
                <span
                  className={`font-label-sm text-label-sm ${
                    state === 'done' ? 'text-tertiary' : state === 'active' ? 'text-primary' : 'text-outline'
                  }`}
                >
                  {state === 'done' ? 'Done' : state === 'active' ? 'Now' : 'Next'}
                </span>
              </div>
              <h5 className="font-label-md text-label-md text-on-surface">{title}</h5>
              <p className="font-body-sm text-xs text-on-surface-variant [overflow-wrap:anywhere]">{text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-space-sm pt-space-sm border-t border-outline-variant/30">
        <button
          onClick={() => open(order)}
          className="px-space-md py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md shadow-sm flex items-center gap-2"
        >
          <Receipt size={18} /> {order.emailSent ? 'View order details' : 'Finish sending this order'}
        </button>
        <a
          href={askHref(order)}
          className="px-space-md py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-2"
        >
          <MessageCircle size={18} /> Ask about this order
        </a>
      </div>
    </article>
  );
}

export function OrderRow({ order }: { order: PlacedOrder }) {
  const open = useOpenOrder();
  const first = order.items[0];
  const origins = [...new Set(order.items.map((i) => i.country))].join(' · ');
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-space-md shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-space-md md:items-center justify-between">
      <div className="flex items-center gap-space-md min-w-0">
        <div className="w-20 h-24 rounded-xl overflow-hidden shadow-sm shrink-0 bg-surface-container">
          {first && <ProductImage src={first.image} name={first.name} className="w-full h-full object-cover" />}
        </div>
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label-sm text-label-sm text-on-surface">{order.ref}</span>
            <StatusChip order={order} />
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">{orderTitle(order)}</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{origins}</p>
          <p className="font-label-sm text-label-sm text-outline">Placed {dateLabel(order.placedAt)}</p>
        </div>
      </div>
      <div className="flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
        <span className="font-headline-sm text-headline-sm text-on-surface">{money(subtotalOf(order.items))}</span>
        <div className="flex gap-2">
          <a
            href={askHref(order)}
            className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm"
          >
            Ask
          </a>
          <button
            onClick={() => open(order)}
            className="px-3 py-1.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

export function NoOrders() {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm text-center flex flex-col items-center gap-space-sm">
      <ShoppingBag size={40} className="text-outline-variant" />
      <h2 className="font-headline-sm text-headline-sm text-on-surface">No orders on this device yet</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
        When you place an order, it appears here so you can follow it. Already ordered on another
        device? We&apos;ve emailed you about it.
      </p>
      <Link
        href="/shop"
        className="mt-space-sm h-11 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md inline-flex items-center gap-2"
      >
        Browse the collection
      </Link>
    </div>
  );
}

export function OrdersNote() {
  return (
    <p className="font-body-sm text-body-sm text-on-surface-variant">
      Shows orders placed in this browser. Full order history across all your devices is coming soon.
    </p>
  );
}
