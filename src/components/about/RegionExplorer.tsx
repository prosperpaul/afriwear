'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Handshake, MapPin } from 'lucide-react';
import { regions } from '@/data/regions';
import { sampleProducts } from '@/data/products';

const pieceCount = (slug: string) => sampleProducts.filter((p) => p.region === slug).length;

export default function RegionExplorer() {
  const [active, setActive] = useState<string>('all');
  const shown = active === 'all' ? regions : regions.filter((r) => r.slug === active);

  return (
    <>
      <div role="tablist" aria-label="Filter by region" className="flex flex-wrap justify-center gap-space-xs mb-space-lg">
        {[{ slug: 'all', name: 'All regions' }, ...regions].map((r) => {
          const selected = active === r.slug;
          return (
            <button
              key={r.slug}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(r.slug)}
              className={`h-10 px-space-md rounded-full font-label-md text-label-md transition-colors ${
                selected ? 'bg-inverse-surface text-inverse-on-surface' : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
              }`}
            >
              {r.name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
        {shown.map((r) => (
          <article key={r.slug} className="p-space-lg rounded-2xl bg-surface shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-start justify-between gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">{r.name}</span>
              <MapPin size={18} className="text-outline shrink-0" />
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{r.tag}</h3>
            <p className="font-label-md text-label-md text-secondary">{r.styles.join(' · ')}</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{r.blurb}</p>
            <p className="font-body-sm text-[13px] text-outline">
              {r.countries.slice(0, 6).join(', ')}
              {r.countries.length > 6 ? ` and ${r.countries.length - 6} more` : ''}
            </p>
            <div className="flex items-center justify-between pt-space-sm border-t border-outline-variant/30">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {r.countries.length} countries · {pieceCount(r.slug)} pieces
              </span>
              <Link href={`/shop?region=${r.slug}`} className="font-label-md text-label-md text-primary flex items-center gap-1 hover:underline">
                Explore <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}

        <article className="p-space-lg rounded-2xl bg-primary-fixed/60 ring-2 ring-primary-container/40 flex flex-col gap-space-sm">
          <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center">
            <Handshake size={22} />
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">Fair pay for makers</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
            Artisans keep 80–85% of every sale. Make traditional wear in any African country? We&apos;d
            love to hear from you.
          </p>
          <Link href="/sell" className="font-label-md text-label-md text-primary flex items-center gap-1 hover:underline">
            Sell on AfriWear <ArrowRight size={15} />
          </Link>
        </article>
      </div>
    </>
  );
}
