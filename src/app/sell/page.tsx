import type { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowDown, BadgeCheck, BookOpen, Calculator, ChevronDown, Globe2, HandCoins,
  MessageSquareText, Rocket, Search, Send, Tag, Users,
} from 'lucide-react';
import { contactEmail } from '@/data/site';
import { countries } from '@/data/products';
import EarningsCalculator from '@/components/sell/EarningsCalculator';
import VendorApplication from '@/components/sell/VendorApplication';

export const metadata: Metadata = {
  title: 'Sell on AfriWear | Share your craft with the world',
  description:
    'Are you an African designer, weaver or tailor? Sell your traditional wear to customers worldwide on AfriWear and keep 80–85% of every sale.',
};

const countryCount = countries.length - 1;

const pillars = [
  {
    icon: HandCoins,
    title: 'Keep 80–85% of every sale',
    text: 'AfriWear takes a 15–20% commission only when a piece sells. The rest of the price goes to you.',
  },
  {
    icon: Globe2,
    title: 'Reach customers worldwide',
    text: 'Show your work to the African diaspora and lovers of traditional wear in the UK, US, Canada, Europe and across Africa.',
  },
  {
    icon: Tag,
    title: 'Set your own prices',
    text: 'You decide what your work is worth. We help you present it so customers understand the craft behind the price.',
  },
  {
    icon: MessageSquareText,
    title: 'We handle the customers',
    text: 'We look after enquiries, sizing questions and order confirmation, so you can focus on making.',
  },
  {
    icon: BookOpen,
    title: 'Your craft’s story, told well',
    text: 'Every product page shares where a garment comes from and what it means, so your heritage travels with your work.',
  },
];

const steps = [
  {
    icon: Send,
    title: 'Apply',
    text: 'Fill in the short form below with your details and, if you have one, a link to your work.',
  },
  {
    icon: Search,
    title: 'We get in touch',
    text: 'We review your application and contact you to learn about your pieces, prices and how you work.',
  },
  {
    icon: Rocket,
    title: 'Your pieces go live',
    text: 'We add your photos and the story behind each piece, and start sharing your work with customers.',
  },
];

const faqs = [
  {
    q: 'How much does AfriWear charge?',
    a: 'AfriWear takes a 15–20% commission on each piece sold, so you keep 80–85% of the price. Your exact rate is agreed with you when you join.',
  },
  {
    q: 'Who can apply?',
    a: `Designers, weavers, tailors, dyers and workshops making authentic traditional wear in any of Africa’s ${countryCount} countries, and diaspora designers working with African craftspeople.`,
  },
  {
    q: 'How and when do I get paid?',
    a: 'We agree a payment method and schedule with you when you join, based on what works in your country.',
  },
  {
    q: 'Who handles delivery?',
    a: 'Delivery arrangements depend on where you are and where the customer is. We agree how pieces are sent with you during onboarding.',
  },
  {
    q: 'Do I need professional photos?',
    a: 'No. Good, clear photos taken in daylight are a great start, and we can advise on how to show your pieces at their best.',
  },
];

export default function SellPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-margin-mobile lg:px-margin py-space-xl lg:py-24 bg-surface">
        <div className="absolute -top-32 right-10 w-96 h-96 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            <span className="self-start px-3 py-1 rounded-full bg-secondary-container/20 text-secondary font-label-md text-label-md uppercase tracking-wider">
              For artisans & designers
            </span>
            <h1 className="font-display-lg text-headline-lg lg:text-display-lg text-on-surface tracking-tight leading-[1.08]">
              Share Your Craft <br className="hidden sm:inline" />
              <span className="italic font-normal text-primary">With the World.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              AfriWear connects African designers, weavers and tailors with customers around the
              world who are looking for authentic traditional wear. You make; we help you reach the
              people who&apos;ll treasure your work.
            </p>
            <div className="flex flex-col sm:flex-row gap-space-md">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5"
              >
                Apply to sell <ArrowDown size={18} />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg transition-colors"
              >
                <Calculator size={18} className="text-primary" /> See what you could earn
              </a>
            </div>
            <dl className="pt-6 border-t border-outline-variant/30 grid grid-cols-3 gap-4">
              {[
                ['80–85%', 'Of each sale to you', 'text-primary'],
                [String(countryCount), 'African countries welcome', 'text-secondary'],
                ['Worldwide', 'Customers', 'text-tertiary'],
              ].map(([value, label, color]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className={`font-headline-sm text-[18px] leading-tight sm:text-headline-sm font-bold ${color}`}>{value}</dd>
                  <dd className="font-label-sm text-label-sm text-on-surface-variant">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl bg-surface-container">
                <Image
                  src="/images/home/artisan.jpg"
                  alt="A master weaver smiling in his workshop, holding skeins of golden and indigo yarn"
                  fill
                  priority
                  sizes="(min-width: 1024px) 28vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-surface">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm uppercase tracking-wider">
                    Hand-woven heritage
                  </span>
                  <p className="font-headline-sm text-headline-sm mt-1">Your craft, worldwide</p>
                </div>
              </div>
              <div className="col-span-4 flex flex-col gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-surface-container">
                  <Image src="/images/home/story-kente.jpg" alt="Hands weaving Kente cloth on a wooden loom" fill sizes="15vw" className="object-cover" />
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-high shadow-sm flex flex-col gap-space-sm">
                  <span className="w-10 h-10 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center">
                    <BadgeCheck size={20} />
                  </span>
                  <p className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary">Authentic only</p>
                  <p className="font-body-sm text-body-sm text-on-surface leading-tight">Made by you or your workshop</p>
                  <div className="h-1 kente-strip rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-1 kente-strip" />

      {/* Benefits */}
      <section className="px-margin-mobile lg:px-margin py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-xl">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Why sell with us</span>
              <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
                Built for African makers
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Fair pay, a global audience and your heritage presented with the respect it deserves.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <article
                key={title}
                className={`p-space-lg rounded-2xl bg-surface shadow-sm flex flex-col gap-space-sm ${i === 0 ? 'lg:row-span-1 ring-2 ring-primary-container/40' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                    <Icon size={22} />
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">0{i + 1}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{text}</p>
              </article>
            ))}
            <article className="p-space-lg rounded-2xl bg-inverse-surface text-inverse-on-surface shadow-sm flex flex-col justify-between gap-space-md">
              <div>
                <Users size={26} className="text-secondary-container" />
                <h3 className="font-headline-sm text-headline-sm text-surface mt-space-sm">Become a founding vendor</h3>
                <p className="font-body-sm text-body-sm text-surface-container-low mt-1">
                  We&apos;re building our first group of makers now. Join early and grow with us.
                </p>
              </div>
              <a href="#apply" className="self-start h-11 px-space-lg rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md flex items-center">
                Apply now
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-margin-mobile lg:px-margin py-space-xl bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">How it works</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              From your workshop to the world
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">Three simple steps to start selling.</p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative p-space-lg rounded-2xl bg-surface-container-low shadow-sm">
                <span className="font-display-md text-display-md text-primary-container/40 leading-none">0{i + 1}</span>
                <span className="absolute top-space-lg right-space-lg w-11 h-11 rounded-full bg-surface text-primary flex items-center justify-center shadow-sm">
                  <Icon size={20} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mt-space-sm">{title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="scroll-mt-24 px-margin-mobile lg:px-margin py-space-xl bg-primary-fixed/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-5">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Clear, fair pay</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              See what you could earn
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
              You set the price. When a piece sells, you keep 80–85% and AfriWear keeps 15–20% to
              run the shop, find customers and look after orders. Move the sliders to see what that
              means for you.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EarningsCalculator />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-margin-mobile lg:px-margin py-space-xl bg-surface">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-space-lg">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">Questions</span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
              Frequently asked
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-2xl bg-surface-container-low shadow-sm overflow-hidden">
                <summary className="list-none [&::-webkit-details-marker]:hidden p-space-md flex items-center justify-between gap-space-md cursor-pointer hover:bg-surface-container">
                  <span className="font-headline-sm text-[19px] text-on-surface">{f.q}</span>
                  <ChevronDown size={22} className="shrink-0 text-on-surface-variant transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-space-md pb-space-md font-body-md text-body-md text-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-space-md">
            Another question? Email{' '}
            <a href={`mailto:${contactEmail}`} className="text-primary underline">
              {contactEmail}
            </a>
          </p>
        </div>
      </section>

      {/* Application */}
      <section id="apply" className="scroll-mt-24 px-margin-mobile lg:px-margin py-space-xl bg-surface-container-low">
        <div className="relative max-w-4xl mx-auto bg-surface rounded-lg p-space-md sm:p-space-xl shadow-lg overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 kente-strip" />
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Vendor application</span>
          <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-1">
            Apply to sell on AfriWear
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs mb-space-lg">
            It takes about two minutes. We read every application and reply by email or WhatsApp.
          </p>
          <VendorApplication />
        </div>
      </section>
    </>
  );
}
