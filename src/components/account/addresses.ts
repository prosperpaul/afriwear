import type { User } from '@supabase/supabase-js';
import { getSupabase } from '@/lib/supabase/client';

// Delivery addresses saved on the customer's account (Supabase user metadata).
export interface SavedAddress {
  id: string;
  label: string; // e.g. "Home", "Work"
  firstName: string;
  lastName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

export const emptyAddress: Omit<SavedAddress, 'id'> = {
  label: 'Home',
  firstName: '',
  lastName: '',
  phone: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  postcode: '',
  country: '',
};

export const MAX_ADDRESSES = 5;

export function addressesOf(user: User | null): SavedAddress[] {
  const list: unknown = user?.user_metadata?.addresses;
  return Array.isArray(list)
    ? list.filter((a): a is SavedAddress => !!a && typeof a.id === 'string' && typeof a.address1 === 'string')
    : [];
}

// The first address in the list is the default.
export function defaultAddress(user: User | null): SavedAddress | null {
  return addressesOf(user)[0] ?? null;
}

export async function saveAddresses(list: SavedAddress[]): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return 'Accounts are not switched on yet.';
  const { error } = await supabase.auth.updateUser({ data: { addresses: list.slice(0, MAX_ADDRESSES) } });
  return error ? error.message : null;
}

export function addressLines(a: SavedAddress): string[] {
  return [
    a.address1,
    a.address2,
    [a.city, a.state, a.postcode].filter(Boolean).join(', '),
    a.country,
  ].filter(Boolean);
}

export const newAddressId = () => Math.random().toString(36).slice(2, 10);
