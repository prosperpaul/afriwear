import Link from 'next/link';
import { Instagram, Twitter, Mail } from 'lucide-react';
import { contactEmail, mailto } from '@/data/site';

const socialClass =
  'w-11 h-11 rounded-full bg-surface/10 hover:bg-primary-container flex items-center justify-center text-surface transition-colors';
const headingClass = 'font-label-lg text-label-lg text-secondary-fixed uppercase tracking-wider';
const linkClass = 'font-body-sm text-body-sm text-outline-variant hover:text-surface transition-colors';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All pieces', href: '/shop' },
      { label: 'Women', href: '/shop?category=Women' },
      { label: 'Men', href: '/shop?category=Men' },
      { label: 'Unisex', href: '/shop?category=Unisex' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Our story', href: '/about' },
      { label: 'Shop by region', href: '/#regions' },
      { label: 'Ceremonial edit', href: '/#ceremony' },
      { label: 'Stories behind the wear', href: '/#stories' },
      { label: 'Our artisans', href: '/#artisans' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Contact us', href: mailto('Question for AfriWear') },
      { label: 'Order enquiries', href: mailto('Order enquiry') },
      { label: 'Become a vendor', href: '/sell' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface">
      <div className="h-1 kente-strip" />
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-space-xl pb-space-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl mb-space-xl">
          <div className="lg:col-span-2 flex flex-col gap-space-md">
            <p className="font-headline-md text-headline-md tracking-tight">
              <span className="text-surface font-medium">Afri</span>
              <span className="text-secondary-container font-bold">Wear</span>
            </p>
            <p className="font-body-md text-body-md text-outline-variant max-w-sm">
              Authentic African traditional wear from all 54 countries, with the story behind
              every piece and fair pay for the artisans who make it.
            </p>
            <div className="flex items-center gap-space-sm">
              <a href="#" aria-label="Instagram" className={socialClass}>
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Twitter" className={socialClass}>
                <Twitter size={18} />
              </a>
              <a href={`mailto:${contactEmail}`} aria-label="Email" className={socialClass}>
                <Mail size={18} />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-space-sm">
              <span className={headingClass}>{col.title}</span>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-space-lg border-t border-surface/10 flex flex-col md:flex-row items-center justify-between gap-space-sm font-body-sm text-body-sm text-outline-variant">
          <span>© {new Date().getFullYear()} AfriWear. All rights reserved.</span>
          <span>Founded by Chiamaka Prosper Nkwazema</span>
        </div>
      </div>
    </footer>
  );
}
