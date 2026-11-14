import Link from 'next/link';
import { ArrowLeft, BadgeCheck, Mail, ShieldCheck } from 'lucide-react';
import { contactEmail } from '@/data/site';

// Simpler header used on the checkout page so customers stay focused.
export default function CheckoutHeader() {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-inverse-surface text-inverse-on-surface shadow-[0_4px_20px_rgba(43,22,10,0.12)]">
        <div className="h-20 max-w-[1440px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <Link href="/" aria-label="AfriWear home" className="font-headline-md text-headline-md tracking-tight">
              <span className="text-surface font-medium">Afri</span>
              <span className="text-secondary-container font-bold">Wear</span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 pl-space-md border-l border-inverse-on-surface/20 font-label-md text-label-md uppercase tracking-widest text-secondary-fixed">
              <ShieldCheck size={16} /> Checkout
            </span>
          </div>
          <div className="flex items-center gap-space-md">
            <a
              href={`mailto:${contactEmail}`}
              className="hidden md:inline-flex items-center gap-1.5 font-label-md text-label-md text-inverse-on-surface/80 hover:text-inverse-on-surface"
            >
              <Mail size={16} /> Need help?
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 h-10 px-space-md rounded-full bg-inverse-on-surface/10 hover:bg-inverse-on-surface/20 font-label-md text-label-md"
            >
              <ArrowLeft size={16} /> Back to shop
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-surface-container py-space-sm">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin flex flex-wrap items-center justify-between gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <span className="flex items-center gap-space-sm">
            <BadgeCheck size={16} className="text-tertiary" /> Authentic traditional wear from 54 countries
          </span>
          <span className="flex items-center gap-1 text-primary">
            <ShieldCheck size={16} /> No payment taken until we confirm your order
          </span>
        </div>
      </div>
      <div className="h-1 kente-strip" />
    </header>
  );
}
