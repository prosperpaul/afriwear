import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { regions } from '@/data/regions';
import SectionHeading from './SectionHeading';

const tagColors = [
  'bg-tertiary-container text-on-tertiary-container',
  'bg-secondary text-on-secondary',
  'bg-primary-container text-on-primary',
  'bg-tertiary text-on-tertiary',
  'bg-secondary-container text-on-secondary-container',
];

export default function RegionGrid() {
  return (
    <section id="regions" className="scroll-mt-24 w-full px-margin-mobile lg:px-margin py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-space-xl">
          <SectionHeading
            overline="Shop by region"
            title="Curated Across the Continent"
            intro="Explore the textiles, silhouettes and techniques that define each corner of Africa."
          />
        </div>

        {/* Swipeable row on small screens, five-column grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-5 gap-space-md overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-margin-mobile px-margin-mobile lg:mx-0 lg:px-0 pb-2">
          {regions.map((r, i) => (
            <Link
              key={r.slug}
              href={`/shop?region=${r.slug}`}
              className="group relative shrink-0 w-[78%] sm:w-[45%] lg:w-auto snap-start rounded-2xl overflow-hidden bg-surface-container transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between p-6 min-h-[380px]"
            >
              <Image
                src={r.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, 80vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-inverse-surface/30 via-transparent to-inverse-surface/85" />

              <div className="relative flex justify-between items-start gap-2">
                <span className={`px-3 py-1 rounded-full font-label-sm text-label-sm shadow-md ${tagColors[i % tagColors.length]}`}>
                  {r.tag}
                </span>
                <span className="w-8 h-8 shrink-0 rounded-full bg-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center text-on-surface group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="relative">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                  {r.countries.length} countries
                </span>
                <h3 className="font-headline-sm text-headline-sm text-surface mt-1 mb-2">{r.name}</h3>
                <p className="font-body-sm text-body-sm text-outline-variant line-clamp-2">{r.blurb}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {r.styles.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded-full bg-surface/20 backdrop-blur-sm text-[11px] font-medium text-surface">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
