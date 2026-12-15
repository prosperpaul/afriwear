'use client';

import Link from 'next/link';
import { BadgeCheck, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/product';
import { regions } from '@/data/regions';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/cartSlice';
import { openCart } from '@/store/uiSlice';
import ProductImage from '../ProductImage';
import WishlistButton from '../wishlist/WishlistButton';

interface Props {
  product: Product;
  // Called after "Add to Bag". Without it, the bag drawer opens instead.
  onAdded?: (product: Product) => void;
}

export default function ShopProductCard({ product, onAdded }: Props) {
  const dispatch = useAppDispatch();
  const regionName = regions.find((r) => r.slug === product.region)?.name;
  const href = `/shop/${product.slug}`;

  const add = () => {
    dispatch(addToCart({ product }));
    if (onAdded) onAdded(product);
    else dispatch(openCart());
  };

  return (
    <article className="group flex flex-col bg-surface-container-low rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <Link href={href} className="relative block w-full aspect-[3/4] overflow-hidden bg-surface-container" tabIndex={-1}>
        <ProductImage
          src={product.image}
          name={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
          <BadgeCheck size={14} className="text-secondary-container" />
          {product.country}
        </span>
        <WishlistButton slug={product.slug} name={product.name} className="absolute top-3 right-3" />
        {product.illustration && (
          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-sm bg-inverse-surface/80 backdrop-blur-md text-surface-container-lowest font-label-sm text-label-sm">
            Illustration
          </span>
        )}
        {regionName && (
          <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-sm bg-tertiary text-on-tertiary font-label-sm text-label-sm uppercase tracking-wider">
            {regionName}
          </span>
        )}
      </Link>

      <div className="p-space-md flex flex-col flex-1 justify-between gap-space-sm">
        <div>
          <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1 mt-0.5">
            <Link href={href} className="hover:text-primary transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-0.5">
            {product.description}
          </p>
        </div>
        <div className="pt-space-xs flex flex-col gap-2">
          <span className="font-headline-sm text-headline-sm font-bold text-on-surface">${product.price}</span>
          <button
            onClick={add}
            className="w-full h-11 px-space-md rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ShoppingBag size={18} /> Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
