import type { User } from '@supabase/supabase-js';

// Shopping preferences saved on the customer's account (Supabase user metadata).
export interface Preferences {
  currency: string; // currency they'd like to pay in; site prices stay in USD
  units: 'cm' | 'in'; // size guide measurements
  contact: 'email' | 'whatsapp'; // how we reach them about orders
  news: boolean; // new arrivals and stories by email
}

export const defaultPreferences: Preferences = {
  currency: 'USD',
  units: 'cm',
  contact: 'email',
  news: false,
};

export const currencies = [
  { code: 'USD', name: 'US dollar' },
  { code: 'GBP', name: 'British pound' },
  { code: 'EUR', name: 'Euro' },
  { code: 'CAD', name: 'Canadian dollar' },
  { code: 'NGN', name: 'Nigerian naira' },
  { code: 'GHS', name: 'Ghanaian cedi' },
  { code: 'KES', name: 'Kenyan shilling' },
  { code: 'ZAR', name: 'South African rand' },
  { code: 'XOF', name: 'West African CFA franc' },
  { code: 'MAD', name: 'Moroccan dirham' },
];

export const currencyName = (code: string) => currencies.find((c) => c.code === code)?.name ?? code;

export function preferencesOf(user: User | null): Preferences {
  const p = (user?.user_metadata?.preferences ?? {}) as Partial<Preferences>;
  return {
    currency: currencies.some((c) => c.code === p.currency) ? p.currency! : defaultPreferences.currency,
    units: p.units === 'in' ? 'in' : 'cm',
    contact: p.contact === 'whatsapp' ? 'whatsapp' : 'email',
    news: p.news === true,
  };
}
