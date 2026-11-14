import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Quote, Store } from 'lucide-react';
import { sampleProducts, countries } from '@/data/products';

const metrics = [
  { value: String(countries.length - 1), label: 'Countries represented' },
  { value: String(sampleProducts.length), label: 'Traditional styles' },
  { value: '80–85%', label: 'Of each sale to the maker' },
];

export default function ArtisanSpotlight() {
  return (
    <section id="artisans" className="scroll-mt-24 w-full px-margin-mobile lg:px-margin py-space-xl bg-surface-container-high/30">
      <div className="max-w-[1440px] mx-auto bg-surface rounded-lg p-6 sm:p-8 lg:p-14 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-md bg-surface-container-high">
              <Image
                src="/images/home/artisan.jpg"
                alt="An elderly master weaver smiling in his workshop, holding skeins of golden and indigo yarn"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-inverse-surface/90 backdrop-blur-md text-surface p-4 rounded flex items-center justify-between gap-3">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-container">
                    Handwoven heritage
                  </span>
                  <p className="font-body-sm text-body-sm font-semibold">Made by master artisans</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 mb-3 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm uppercase tracking-wider">
              Our artisans
            </span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface leading-tight">
              The Hands Behind Every Piece
            </h2>
            <p className="font-body-md text-body-md text-secondary font-medium mb-6">
              Weavers, dyers and tailors keeping centuries-old traditions alive.
            </p>

            <blockquote className="relative p-6 rounded-2xl bg-surface-container-low mb-8">
              <Quote size={36} className="absolute -top-4 left-4 text-secondary-container" />
              <p className="font-headline-sm text-[20px] md:text-[22px] italic text-on-surface leading-relaxed pt-2">
                Every thread carries generations of knowledge. When you wear a piece from AfriWear,
                you carry that heritage with you, and the artisan who made it is paid fairly for
                their work.
              </p>
              <footer className="mt-3 font-label-md text-label-md text-on-surface-variant">
                — The AfriWear promise
              </footer>
            </blockquote>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              {metrics.map((m) => (
                <div key={m.label} className="p-3 sm:p-4 rounded bg-surface-container">
                  <span className="block font-display-md-mobile text-[24px] sm:text-display-md-mobile md:text-display-md text-primary font-bold">
                    {m.value}
                  </span>
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 h-12 px-8 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-lg shadow-primary-container/20 transition-all hover:scale-[1.02]"
              >
                Shop the Collection <ArrowRight size={18} />
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors"
              >
                <Store size={18} /> Become a Vendor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
