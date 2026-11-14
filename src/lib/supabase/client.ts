import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

// Supabase handles AfriWear accounts (sign-in, sign-up, password resets).
// Keys come from .env.local (see docs/ACCOUNTS_SETUP.md). Until they're set,
// accounts are simply switched off and the rest of the site works as normal.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const accountsEnabled = Boolean(url && key);

let client: SupabaseClient | null = null;

// Browser-side Supabase client (one shared instance), or null when accounts
// aren't configured.
export function getSupabase(): SupabaseClient | null {
  if (!accountsEnabled || typeof window === 'undefined') return null;
  client ??= createBrowserClient(url!, key!);
  return client;
}
