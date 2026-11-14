'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { sampleProducts } from '@/data/products';
import type { Product } from '@/types/product';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/cartSlice';
import { openCart } from '@/store/uiSlice';
import ProductImage from '../ProductImage';
import SectionHeading from './SectionHeading';

// Featured pieces, picked from the real catalogue by country + name.
const picks: { country: string; name: string; badge: string }[] = [
  { country: 'Ghana', name: 'Kente Cloth', badge: 'Hand-loomed' },
  { country: 'Nigeria', name: 'Agbada', badge: 'Ceremonial' },
  { country: 'Ethiopia', name: 'Habesha Kemis', badge: 'Hand-embroidered' },
  { country: 'Senegal', name: 'Grand Boubou', badge: 'Statement piece' },
];

const featured = picks
  .map((p) => ({
    ...p,
    product: sampleProducts.find((x) => x.country === p.country && x.name === p.name),
  }))
  .filter((p): p is typeof p & { product: Product } => Boolean(p.product));

export default function CeremonyCapsule() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return (
    <section id="ceremony" className="scroll-mt-24 w-full px-margin-mobile lg:px-margin py-space-xl bg-surface-container-low/50">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <SectionHeading
            tone="secondary"
            overline="The ceremonial edit"
            title="Wedding & Ceremony"
            intro="Pieces made for weddings, naming ceremonies, festivals and every big occasion."
          />
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-primary-container"
          >
            Shop all {sampleProducts.length} pieces
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {featured.map(({ product, badge }) => (
            <div
              key={product.id}
              onClick={() => router.push(`/shop/${product.slug}`)}
              className="group cursor-pointer bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-high">
                <ProductImage
                  src={product.image}
                  name={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-inverse-surface/85 backdrop-blur-sm text-surface font-label-sm text-label-sm">
                    {badge}
                  </span>
                  <span className="w-fit px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[10px] uppercase tracking-wider">
                    {product.country}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  {product.country} · {product.category}
                </span>
                <h3 className="font-headline-sm text-[18px] text-on-surface font-semibold mt-1 mb-1 leading-snug group-hover:text-primary transition-colors">
                  <Link href={`/shop/${product.slug}`} onClick={(e) => e.stopPropagation()}>
                    {product.name}
                  </Link>
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {product.description}
                </p>
                <p className="mt-auto pt-space-md font-headline-sm text-headline-sm text-on-surface font-bold">
                  ${product.price}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(addToCart({ product }));
                    dispatch(openCart());
                  }}
                  className="w-full mt-space-md h-11 rounded-full bg-surface-container-high hover:bg-primary-container text-on-surface hover:text-on-primary font-label-md text-label-md transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingBag size={18} /> Add to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
