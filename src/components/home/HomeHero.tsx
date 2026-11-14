import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users } from 'lucide-react';
import { sampleProducts, countries } from '@/data/products';
import { regions } from '@/data/regions';

const stats = [
  { value: String(sampleProducts.length), label: 'Traditional styles' },
  { value: String(countries.length - 1), label: 'African countries' }, // minus the "All" option
  { value: String(regions.length), label: 'Regions' },
];

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-inverse-surface">
      <Image
        src="/images/home/hero.jpg"
        alt="Models in embroidered ceremonial African garments standing in a desert at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-105"
      />
      {/* Warm scrims keep the text readable over the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface/95 via-inverse-surface/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-transparent to-inverse-surface/40" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-space-xl lg:pt-24 pb-space-xl flex flex-col justify-between gap-space-xl min-h-[640px] lg:min-h-[780px]">
        <div className="max-w-2xl my-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/20 backdrop-blur-md mb-space-lg">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
              Authentic traditional wear · 54 countries
            </span>
          </div>

          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-surface tracking-tight mb-space-md leading-[1.08]">
            African Traditional Wear, <br className="hidden sm:inline" />
            <span className="italic text-secondary-container">Reimagined</span>
          </h1>

          <p className="font-body-md text-body-md md:text-body-lg text-surface-container-low max-w-xl mb-space-xl">
            Authentic pieces from artisans across all 54 African countries: Kente, Agbada, Grand
            Boubou, Habesha Kemis, Kitenge and more, each with the story behind it.
          </p>

          <div className="flex flex-wrap items-center gap-space-md">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 h-14 px-8 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-xl shadow-primary-container/30 transition-all hover:scale-[1.02] active:scale-95"
            >
              Shop the Collection
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#artisans"
              className="inline-flex items-center gap-2.5 h-14 px-7 rounded-full bg-surface/15 hover:bg-surface/25 backdrop-blur-md text-surface font-label-lg text-label-lg transition-all hover:scale-[1.02]"
            >
              <Users size={20} className="text-secondary-container" />
              Meet the Artisans
            </Link>
          </div>
        </div>

        <div className="w-full flex flex-wrap items-center justify-between gap-y-3 gap-x-space-lg bg-surface-container-lowest/10 backdrop-blur-md rounded-2xl px-6 py-4">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-space-lg">
              {i > 0 && <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-secondary-container/60" />}
              <div className="flex items-center gap-3">
                <span className="font-headline-sm text-headline-sm text-secondary-fixed font-bold">
                  {s.value}
                </span>
                <span className="font-label-md text-label-md uppercase tracking-wider text-surface-container-low">
                  {s.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
