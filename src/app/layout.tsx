import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import StoreProvider from './StoreProvider';
import SiteShell from '@/components/SiteShell';
import './globals.css';

// Fonts are self-hosted by Next.js at build time (no runtime Google Fonts request).
const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AfriWear — Authentic African Traditional Wear',
  description:
    'AfriWear — shop authentic African traditional wear from across the continent. Dashiki, Kente, Agbada, Boubou, Kitenge and more, each with its cultural story.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. QuillBot) add attributes
    // to <html> before React loads; ignore those on this tag only.
    <html lang="en" className={`${display.variable} ${sans.variable} scroll-smooth`} suppressHydrationWarning>
      <body>
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
