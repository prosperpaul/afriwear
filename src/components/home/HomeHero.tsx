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

// Names for the scrolling ribbon at the bottom, with a colour for each.
const ribbon = [
  'Kente', 'Agbada', 'Grand Boubou', 'Habesha Kemis', 'Dashiki', 'Kitenge',
  'Fugu Smock', 'Bogolan', 'Kaftan', 'Basotho Blanket', 'Shweshwe', 'Toghu',
];
const ribbonColours = ['text-secondary-container', 'text-surface', 'text-[#9fbf7a]', 'text-[#ff8a5b]'];

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-inverse-surface text-surface">
      {/* Cover photo in full colour. On phones it is a banner at the top;
          on desktop it fills the hero, darkened only behind the text. */}
      <div className="absolute inset-x-0 top-0 h-[340px] sm:h-[440px] lg:inset-0 lg:h-auto">
        <Image
          src="/images/home/hero.jpg"
          alt="A couple in embroidered ceremonial African wear standing in the desert at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[55%_20%] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent via-40% to-transparent lg:bg-gradient-to-r lg:from-inverse-surface/95 lg:via-inverse-surface/60 lg:via-40% lg:to-transparent lg:to-65%" />
      </div>
      <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-primary-container/30 blur-[120px] hidden lg:block" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-[260px] sm:pt-[340px] lg:pt-28 pb-space-xl lg:pb-28 lg:min-h-[640px] flex items-end lg:items-center">
        {/* Text */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/15 ring-1 ring-secondary-container/40 mb-space-lg">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-container">
              Authentic traditional wear · 54 countries
            </span>
          </div>

          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg tracking-tight mb-space-md leading-[1.05]">
            African Traditional Wear,{' '}
            <span className="italic bg-gradient-to-r from-secondary-container via-[#ff8a5b] to-primary-container bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>

          <p className="font-body-md text-body-md md:text-body-lg text-surface-container-high max-w-xl mb-space-xl">
            Authentic pieces from all 54 African countries: Kente, Agbada, Grand Boubou, Habesha
            Kemis, Kitenge and more, each with the story behind it.
          </p>

          <div className="flex flex-wrap items-center gap-space-md mb-space-xl">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 h-14 px-8 rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-lg text-label-lg shadow-xl shadow-secondary-container/30 transition-all hover:scale-[1.02] active:scale-95"
            >
              Shop the Collection
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#artisans"
              className="inline-flex items-center gap-2.5 h-14 px-7 rounded-full ring-1 ring-surface/40 hover:bg-surface/10 text-surface font-label-lg text-label-lg transition-all"
            >
              <Users size={20} className="text-secondary-container" />
              Meet the Artisans
            </Link>
          </div>

          <dl className="grid grid-cols-3 gap-space-md max-w-lg">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-headline-lg text-headline-lg text-secondary-container leading-none">{s.value}</dd>
                <dd className="font-label-sm text-label-sm uppercase tracking-wider text-surface-container-high mt-1">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Scrolling ribbon of garment names */}
      <div className="relative z-10 kente-strip h-1.5" />
      <div className="relative z-10 bg-[#2e1c12] py-3 overflow-hidden" aria-hidden="true">
        <div className="hero-ticker flex w-max gap-space-lg whitespace-nowrap">
          {[...ribbon, ...ribbon].map((name, i) => (
            <span key={i} className="flex items-center gap-space-lg font-display text-headline-sm italic">
              <span className={ribbonColours[i % ribbonColours.length]}>{name}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-secondary-container/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
