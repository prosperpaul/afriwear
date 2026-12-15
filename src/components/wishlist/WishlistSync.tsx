'use client';

import { useEffect, useRef } from 'react';
import { getSupabase } from '@/lib/supabase/client';
import { getProductBySlug } from '@/data/products';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addManyToWishlist } from '@/store/wishlistSlice';
import { useUser } from '../account/useUser';

const same = (a: string[], b: string[]) => a.length === b.length && a.every((s, i) => s === b[i]);

// When someone is signed in, keep their wishlist on their account too, so it
// follows them to other devices. Pieces saved before signing in are kept.
export default function WishlistSync() {
  const dispatch = useAppDispatch();
  const { user } = useUser();
  const slugs = useAppSelector((s) => s.wishlist.slugs);
  const synced = useRef<string[] | null>(null); // what the account holds
  const userId = user?.id;

  // On sign-in: merge the account's list into this device's list.
  useEffect(() => {
    if (!user) {
      synced.current = null;
      return;
    }
    const saved = user.user_metadata?.wishlist;
    const fromAccount = Array.isArray(saved)
      ? saved.filter((s): s is string => typeof s === 'string' && !!getProductBySlug(s))
      : [];
    synced.current = fromAccount;
    if (fromAccount.length) dispatch(addManyToWishlist(fromAccount));
    // Only when a different person signs in, not on every profile update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, dispatch]);

  // Save changes to the account (shortly after the last change).
  useEffect(() => {
    if (!userId || !synced.current || same(slugs, synced.current)) return;
    const t = setTimeout(async () => {
      const supabase = getSupabase();
      if (!supabase) return;
      const { error } = await supabase.auth.updateUser({ data: { wishlist: slugs } });
      if (!error) synced.current = slugs;
    }, 800);
    return () => clearTimeout(t);
  }, [slugs, userId]);

  return null;
}
