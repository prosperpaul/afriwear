import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, BookOpen, Eye, Hand, Handshake, HeartHandshake, Scissors, Sparkles, Store } from 'lucide-react';
import { sampleProducts, countries } from '@/data/products';
import { regions } from '@/data/regions';
import RegionExplorer from '@/components/about/RegionExplorer';

export const metadata: Metadata = {
  title: 'Our Story | AfriWear',
  description:
    'AfriWear celebrates African heritage, one outfit at a time: authentic traditional wear from all 54 African countries, with fair pay for the artisans who make it.',
};

const FOUNDER_NAME = 'Chiamaka Prosper Nkwazema';
// Drop a portrait at public/images/founder.jpg and it appears automatically.
const hasFounderPhoto = existsSync(join(process.cwd(), 'public', 'images', 'founder.jpg'));

const countryCount = countries.length - 1;

const stats = [
  { value: String(countryCount), label: 'African countries', sub: 'Every nation represented' },
  { value: String(sampleProducts.length), label: 'Traditional styles', sub: 'And growing' },
  { value: String(regions.length), label: 'Regions', sub: 'North to Southern Africa' },
  { value: '80–85%', label: 'To the maker', sub: 'Of every sale' },
];

const values = [
  {
    icon: BadgeCheck,
    title: 'Authenticity',
    text: 'Real traditional wear made by African artisans and workshops, never mass-produced imitations of their designs.',
    tag: 'Made by hand',
  },
  {
    icon: HeartHandshake,
    title: 'Fair pay',
    text: 'Makers keep 80–85% of every sale, so the people who carry these traditions are paid properly for their skill.',
    tag: '80–85% to artisans',
  },
  {
    icon: BookOpen,
    title: 'Cultural knowledge',
    text: 'We share where each garment comes from, what it means and when it is worn, so its story travels with it.',
    tag: 'A story with every piece',
  },
  {
    icon: Scissors,
    title: 'Made to last',
    text: 'Pieces made with care, in your size or made to measure, to be worn for years and passed down.',
    tag: 'Made to measure available',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-space-lg pb-space-xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-space-lg">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="text-outline-variant">/</span>
          <span className="text-primary font-bold">Our story</span>
        </nav>
        <div className="text-center max-w-4xl mx-auto mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-secondary">Authentic African traditional wear</span>
          <h1 className="font-display-lg text-headline-lg lg:text-display-lg text-on-surface tracking-tight mt-space-sm mb-space-md">
            Celebrating African Heritage, <span className="italic font-normal text-primary-container">One Outfit</span> at a Time
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            AfriWear brings together traditional wear from all {countryCount} African countries and
            the artisans who make it, for the diaspora, for Africa and for everyone who loves
            clothing with meaning.
          </p>
        </div>
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/8] rounded-lg overflow-hidden shadow-xl bg-surface-container">
          <Image
            src="/images/about-hero.jpg"
            alt="Three women in traditional African dress standing in a golden desert"
            fill
            priority
            sizes="(min-width: 1440px) 1344px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/50 via-transparent to-transparent" />
          <span className="absolute bottom-space-md left-space-md right-space-md sm:right-auto inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-md text-label-md shadow-md">
            <BadgeCheck size={18} className="text-tertiary" /> Authentic pieces · Fair pay for makers
          </span>
        </div>
      </section>

      <div className="h-1 kente-strip" />

      {/* Mission & vision */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-xl grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {[
          {
            icon: Handshake,
            over: 'Why we exist',
            title: 'Our mission',
            text: 'To make authentic African traditional wear easy to find and buy anywhere in the world, while making sure the weavers, dyers and tailors behind it are paid fairly for their craft.',
            foot: 'Makers keep 80–85% of each sale',
          },
          {
            icon: Eye,
            over: 'Where we’re going',
            title: 'Our vision',
            text: 'A world where traditional textiles, from Ashanti Kente to Moroccan Kaftans and the Ethiopian Habesha Kemis, are celebrated everywhere for their history, skill and meaning.',
            foot: 'Heritage worn with pride',
          },
        ].map(({ icon: Icon, over, title, text, foot }) => (
          <article key={title} className="p-space-lg md:p-space-xl rounded-lg bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
            <span className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
              <Icon size={24} />
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary mt-space-sm">{over}</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">{title}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant flex-1">{text}</p>
            <p className="flex items-center gap-1.5 font-label-sm text-label-sm text-tertiary pt-space-sm">
              <Sparkles size={15} /> {foot}
            </p>
          </article>
        ))}
      </section>

      {/* Founder */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pb-space-xl">
        <div className="rounded-lg bg-surface-container p-space-md sm:p-space-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-4">
            <div className="relative w-full max-w-sm mx-auto aspect-[4/5] rounded-2xl overflow-hidden shadow-md bg-inverse-surface">
              {hasFounderPhoto ? (
                <Image src="/images/founder.jpg" alt={FOUNDER_NAME} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-space-md text-center p-space-lg">
                  <span className="w-28 h-28 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-display-md text-display-md">
                    CN
                  </span>
                  <span className="font-headline-sm text-headline-sm text-surface">{FOUNDER_NAME}</span>
                  <div className="w-24 h-1 kente-strip rounded-full" />
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-8">
            <span className="flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              <span className="w-2 h-2 rounded-full bg-primary-container" /> Meet the founder
            </span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              Founded by {FOUNDER_NAME}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-md">
              AfriWear was founded by {FOUNDER_NAME} to give African traditional wear the home it
              deserves online: one place where you can discover garments from every country on the
              continent, learn the stories behind them, and buy directly from the artisans who make
              them.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
              Too often, African designs are copied and mass-produced while the makers who keep these
              traditions alive go unpaid. AfriWear is built the other way round: authentic pieces,
              their cultural meaning shared with respect, and most of every sale going back to the
              people who made them.
            </p>
            <Link
              href="/sell"
              className="mt-space-lg inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:underline"
            >
              Are you an artisan? Join us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-surface-container-high/50 py-space-xl px-margin-mobile lg:px-margin">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-space-lg">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">AfriWear in numbers</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              The whole continent, one collection
            </h2>
          </div>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
            {stats.map((s) => (
              <div key={s.label} className="p-space-lg rounded-2xl bg-surface shadow-sm text-center">
                <dd className="font-display-md text-headline-lg md:text-display-md text-primary">{s.value}</dd>
                <dt className="font-label-md text-label-md text-on-surface mt-1">{s.label}</dt>
                <dd className="font-body-sm text-body-sm text-on-surface-variant">{s.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">What we stand for</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">Our values</h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Four promises that guide which pieces we sell and how we work with the people who make them.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {values.map(({ icon: Icon, title, text, tag }) => (
            <article key={title} className="p-space-lg rounded-2xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
              <span className="w-11 h-11 rounded-full bg-surface text-primary flex items-center justify-center shadow-sm">
                <Icon size={22} />
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{text}</p>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary">{tag}</span>
            </article>
          ))}
        </div>
      </section>

      {/* Regions */}
      <section className="bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-space-lg">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Where our pieces come from</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              The Living Loom of the Continent
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              Explore the textiles and silhouettes of Africa&apos;s five regions.
            </p>
          </div>
          <RegionExplorer />
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-xl">
        <div className="relative rounded-lg overflow-hidden bg-inverse-surface text-inverse-on-surface px-6 py-12 sm:p-16 text-center shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1.5 kente-strip" />
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-container/15 blur-3xl pointer-events-none" />
          <span className="relative font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">Join us</span>
          <h2 className="relative font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-surface mt-2 max-w-2xl mx-auto">
            Step into the living history of African wear
          </h2>
          <p className="relative font-body-md text-body-md text-surface-container-low max-w-xl mx-auto mt-space-sm">
            Find a piece that carries a story, or share your own craft with customers around the world.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-space-md justify-center mt-space-lg">
            <Link
              href="/shop"
              className="h-12 px-space-lg rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md"
            >
              Shop the collection <ArrowRight size={18} />
            </Link>
            <Link
              href="/sell"
              className="h-12 px-space-lg rounded-full bg-surface/15 hover:bg-surface/25 text-surface font-label-lg text-label-lg flex items-center justify-center gap-2"
            >
              <Store size={18} /> Become a vendor
            </Link>
          </div>
          <p className="relative mt-space-lg flex items-center justify-center gap-1.5 font-body-sm text-body-sm text-outline-variant">
            <Hand size={15} /> Every piece made by hand, by African artisans
          </p>
        </div>
      </section>
    </>
  );
}
