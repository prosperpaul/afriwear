'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Globe2, Lock, MessageCircleHeart, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateQuantity, removeFromCart } from '../store/cartSlice';
import { regions } from '@/data/regions';
import ProductImage from './ProductImage';

interface CartSidebarProps {
  onClose: () => void;
}

const quickLinks = [
  ...regions.slice(0, 3).map((r) => ({ label: r.name, href: `/shop?region=${r.slug}` })),
  { label: 'Wedding & ceremony', href: '/#ceremony' },
];

const assurances = [
  { icon: BadgeCheck, title: 'Verified artisans', text: 'Makers keep 80–85% of every sale.' },
  { icon: Globe2, title: 'Delivered worldwide', text: 'Delivery to your country, confirmed with you.' },
  { icon: ShieldCheck, title: 'Pay after we confirm', text: 'No payment until sizes and delivery are agreed.' },
];

export default function CartSidebar({ onClose }: CartSidebarProps) {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.items);
  const itemCount = cart.reduce((n, item) => n + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Close on Escape, and stop the page behind from scrolling while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-[2px] animate-fade-in" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 h-full w-full sm:max-w-[540px] bg-surface shadow-2xl flex flex-col animate-slide-in-right"
      >
        <div className="h-1 kente-strip shrink-0" />

        {/* Header */}
        <div className="px-space-md md:px-space-lg pt-space-md pb-space-sm flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-space-sm">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <ShoppingBag size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">Shopping Bag</h2>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <span className="font-label-sm text-[11px] text-tertiary flex items-center gap-1">
                <BadgeCheck size={13} /> From verified artisans
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close bag"
            className="w-11 h-11 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          /* Empty state */
          <div className="flex-1 overflow-y-auto px-space-lg py-space-xl flex flex-col items-center text-center">
            <div className="relative w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center mb-space-md text-secondary shadow-inner">
              <ShoppingBag size={44} />
              <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold">
                0
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-1">Your bag</span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface mb-space-xs">Your bag is empty</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-space-lg">
              Discover ceremonial robes, hand-woven Kente and traditional wear from all 54 African
              countries.
            </p>
            <div className="flex flex-wrap justify-center gap-space-xs mb-space-lg">
              {quickLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={onClose}
                  className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <Link
              href="/shop"
              onClick={onClose}
              className="h-12 px-space-xl rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg shadow-md flex items-center gap-2 transition-transform active:scale-95"
            >
              Explore the collection <ArrowRight size={18} />
            </Link>
            <div className="grid grid-cols-1 gap-space-md mt-space-xl pt-space-lg border-t border-outline-variant/30 text-left w-full">
              {assurances.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-2">
                  <Icon size={20} className="text-primary shrink-0" />
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface">{title}</p>
                    <p className="font-body-sm text-[13px] text-on-surface-variant">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-space-md md:px-space-lg py-space-md flex flex-col gap-space-md">
              {cart.map((item) => (
                <article
                  key={item.lineId}
                  className="p-space-sm md:p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex gap-space-sm shadow-sm"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={onClose}
                    className="relative w-24 h-32 md:w-28 md:h-36 rounded-[0.75rem] overflow-hidden bg-surface-container-high shrink-0"
                  >
                    <ProductImage src={item.image} name={item.name} className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-sm bg-inverse-surface/80 text-inverse-on-surface text-[9px] font-label-sm uppercase tracking-wider">
                      {item.country}
                    </span>
                  </Link>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-label-sm text-[11px] text-secondary font-bold uppercase tracking-wider">
                          {item.country} · {item.category}
                        </span>
                        <button
                          onClick={() => dispatch(removeFromCart(item.lineId))}
                          aria-label={`Remove ${item.name}`}
                          className="-mt-1 -mr-1 w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={onClose}
                        className="block font-headline-sm text-[17px] leading-tight text-on-surface font-semibold truncate hover:text-primary"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                        <span className="bg-surface px-2 py-0.5 rounded-sm">Size: {item.size ?? 'to confirm'}</span>
                        <span className="bg-surface px-2 py-0.5 rounded-sm">${item.price} each</span>
                      </div>
                    </div>
                    <div className="flex items-end justify-between pt-space-sm">
                      <div className="flex items-center bg-surface rounded-full shadow-sm">
                        <button
                          onClick={() => dispatch(updateQuantity({ lineId: item.lineId, delta: -1 }))}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-9 h-9 flex items-center justify-center text-on-surface hover:text-primary disabled:opacity-30 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-1 min-w-6 text-center font-label-md text-label-md text-on-surface" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => dispatch(updateQuantity({ lineId: item.lineId, delta: 1 }))}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-9 h-9 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-headline-sm text-[18px] text-primary font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}

              <div className="p-space-sm rounded-lg bg-surface-container flex items-start gap-space-sm">
                <MessageCircleHeart size={20} className="text-secondary shrink-0 mt-0.5" />
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Need a different size or made-to-measure? Add a note at checkout and we&apos;ll
                  confirm it with you.
                </p>
              </div>
            </div>

            {/* Totals + actions */}
            <div className="p-space-md md:p-space-lg bg-surface-container-low shadow-[0_-8px_20px_rgba(59,36,23,0.04)] flex flex-col gap-space-sm">
              <div className="flex flex-col gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-label-md text-label-md text-on-surface">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span>Delivery</span>
                  <span className="text-tertiary font-semibold">Confirmed after you order</span>
                </div>
                <div className="flex justify-between pt-2 font-headline-sm text-headline-sm text-on-surface">
                  <span>Total</span>
                  <span className="text-primary font-bold">${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 mt-1">
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="w-full h-12 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99]"
                >
                  <Lock size={18} /> Checkout — ${subtotal.toFixed(2)}
                </Link>
                <button
                  onClick={onClose}
                  className="w-full h-11 px-space-md rounded-full hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
                >
                  Continue shopping
                </button>
              </div>
              <p className="text-center font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">
                No payment until we confirm your order · Delivered worldwide
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
