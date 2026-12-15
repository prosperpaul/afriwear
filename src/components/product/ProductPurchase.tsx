'use client';

import { useState } from 'react';
import { Minus, Plus, Ruler, ShoppingBag, Mail, X, Check } from 'lucide-react';
import type { Product } from '@/types/product';
import { sizes } from '@/data/products';
import { mailto } from '@/data/site';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/cartSlice';
import { openCart } from '@/store/uiSlice';
import { useUser } from '../account/useUser';
import { preferencesOf } from '../account/preferences';
import WishlistButton from '../wishlist/WishlistButton';

// Approximate body measurements for standard sizes (bust/chest and waist, cm).
const sizeChart = [
  { size: 'XS', chest: '81–86', waist: '66–71' },
  { size: 'S', chest: '86–91', waist: '71–76' },
  { size: 'M', chest: '91–97', waist: '76–81' },
  { size: 'L', chest: '97–104', waist: '81–89' },
  { size: 'XL', chest: '104–112', waist: '89–97' },
  { size: 'XXL', chest: '112–122', waist: '97–107' },
];

// "81–86" (cm) -> "32–34" (inches).
const toInches = (range: string) =>
  range
    .split('–')
    .map((cm) => Math.round(Number(cm) / 2.54))
    .join('–');

export default function ProductPurchase({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [needSize, setNeedSize] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const { user } = useUser();
  const [unitChoice, setUnitChoice] = useState<'cm' | 'in' | null>(null);
  const units = unitChoice ?? preferencesOf(user).units;
  const show = (range: string) => (units === 'cm' ? range : toInches(range));

  const add = () => {
    if (!size) {
      setNeedSize(true);
      document.getElementById('size-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    dispatch(addToCart({ product, size, quantity }));
    dispatch(openCart());
    setAdded(true);
  };

  return (
    <>
      {/* Size picker */}
      <div id="size-picker" className="flex flex-col gap-space-xs pt-1 scroll-mt-28">
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-on-surface font-bold tracking-wider uppercase">
            Size{size && <span className="text-primary normal-case tracking-normal">: {size}</span>}
          </span>
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="font-label-md text-label-md text-primary font-bold hover:underline flex items-center gap-1"
          >
            <Ruler size={17} /> Size guide
          </button>
        </div>
        <div role="radiogroup" aria-label="Choose a size" className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
          {sizes.map((s) => {
            const selected = size === s;
            const custom = s === 'Made to measure';
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setSize(s);
                  setNeedSize(false);
                  setAdded(false);
                }}
                className={`h-11 px-2 rounded font-label-md text-label-md text-center transition-all ${
                  custom ? 'col-span-3 sm:col-span-6' : ''
                } ${
                  selected
                    ? 'bg-primary text-on-primary ring-2 ring-primary-container shadow-md'
                    : custom
                      ? 'bg-surface-container-high hover:bg-surface-variant text-secondary'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                }`}
              >
                {custom ? '✂ Made to measure' : s}
              </button>
            );
          })}
        </div>
        {needSize && (
          <p role="alert" className="font-label-md text-label-md text-error">
            Please choose a size first.
          </p>
        )}
        {size === 'Made to measure' && (
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            We&apos;ll ask for your measurements when we confirm your order, and the maker will tailor
            it for you.
          </p>
        )}
      </div>

      {/* Quantity + add */}
      <div className="flex flex-col gap-space-sm pt-2">
        <div className="flex items-center gap-space-sm">
          <div className="flex items-center bg-surface-container rounded-full p-1 shadow-sm shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-10 h-10 rounded-full bg-surface hover:bg-surface-container-highest text-on-surface flex items-center justify-center"
            >
              <Minus size={16} />
            </button>
            <span className="w-10 text-center font-label-lg text-label-lg text-on-surface" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
              className="w-10 h-10 rounded-full bg-surface hover:bg-surface-container-highest text-on-surface flex items-center justify-center"
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            type="button"
            onClick={add}
            className="flex-1 h-12 px-space-md rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2.5 shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
          >
            {added ? <Check size={20} /> : <ShoppingBag size={20} />}
            {added ? 'Added to Bag' : `Add to Bag — $${product.price * quantity}`}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <WishlistButton slug={product.slug} name={product.name} variant="pill" />
          <a
            href={mailto(`Question about ${product.name} (${product.country})`)}
            className="h-11 px-4 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-md text-label-md flex items-center justify-center gap-2 transition-all"
          >
            <Mail size={18} /> Ask us about this piece
          </a>
        </div>
      </div>

      {/* Sticky add-to-bag bar on phones */}
      <div className="fixed bottom-0 left-0 w-full z-30 bg-surface/95 backdrop-blur-xl shadow-2xl px-margin-mobile py-space-sm flex items-center justify-between gap-space-sm md:hidden">
        <div className="min-w-0">
          <p className="font-label-sm text-label-sm text-on-surface truncate">{product.name}</p>
          <p className="font-label-md text-label-md text-primary">
            ${product.price} {size ? `· ${size}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={add}
          className="h-11 px-5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-1.5 shrink-0 shadow-md"
        >
          <ShoppingBag size={18} /> {size ? 'Add to Bag' : 'Choose size'}
        </button>
      </div>

      {/* Size guide */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-sm"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-surface rounded-lg p-space-lg shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="flex items-start justify-between gap-space-md">
              <div>
                <span className="font-label-sm text-label-sm text-secondary font-bold uppercase">Fit guide</span>
                <h2 id="size-guide-title" className="font-headline-md text-headline-md text-on-surface">
                  Find your size
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close size guide"
                className="w-11 h-11 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center shrink-0"
              >
                <X size={20} />
              </button>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
              Approximate body measurements in {units === 'cm' ? 'centimetres' : 'inches'}. Traditional garments are often cut
              loose, and each maker&apos;s sizing can vary slightly. If you&apos;re between sizes or
              want a perfect fit, choose <strong>Made to measure</strong>.
            </p>
            <div role="radiogroup" aria-label="Measurement units" className="inline-flex mt-space-md p-1 rounded-full bg-surface-container">
              {(['cm', 'in'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  role="radio"
                  aria-checked={units === u}
                  onClick={() => setUnitChoice(u)}
                  className={`px-space-md h-9 rounded-full font-label-md text-label-md ${
                    units === u ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {u === 'cm' ? 'Centimetres' : 'Inches'}
                </button>
              ))}
            </div>
            <table className="w-full mt-space-md text-left font-body-sm text-body-sm">
              <thead className="bg-surface-container font-label-md text-label-md uppercase tracking-wider text-on-surface">
                <tr>
                  <th className="p-space-sm rounded-l-sm">Size</th>
                  <th className="p-space-sm">Chest / bust ({units})</th>
                  <th className="p-space-sm rounded-r-sm">Waist ({units})</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((r) => (
                  <tr key={r.size} className="border-b border-outline-variant/40 last:border-0">
                    <td className="p-space-sm font-semibold text-on-surface">{r.size}</td>
                    <td className="p-space-sm text-on-surface-variant">{show(r.chest)}</td>
                    <td className="p-space-sm text-on-surface-variant">{show(r.waist)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-body-sm text-body-sm text-outline mt-space-md">
              Not sure? Pick your usual size and mention it in your order email. We confirm the
              fit with you before anything is made or shipped.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
