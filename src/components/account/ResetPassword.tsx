'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { KeyRound, Lock } from 'lucide-react';
import { getSupabase } from '@/lib/supabase/client';
import { useUser } from './useUser';

// Reached from the "reset your password" email. Supabase signs the visitor in
// from the link automatically; here they choose a new password.
export default function ResetPassword() {
  const router = useRouter();
  const { user, loading } = useUser();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return setError('Please use at least 8 characters.');
    if (password !== confirm) return setError('The two passwords don’t match.');
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(error.message);
    else router.replace('/account');
  };

  const field =
    'w-full h-12 rounded-full bg-surface-container-low pl-11 pr-space-md text-on-surface font-body-md text-body-md ' +
    'focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary';

  return (
    <div className="max-w-lg mx-auto px-margin-mobile py-space-xl">
      <div className="bg-surface-container-lowest rounded-lg p-space-md sm:p-space-xl shadow-lg">
        <span className="w-14 h-14 rounded-full bg-primary-fixed text-primary flex items-center justify-center mb-space-md">
          <KeyRound size={26} />
        </span>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Choose a new password</h1>
        {loading ? (
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">Checking your reset link…</p>
        ) : !user ? (
          <>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm">
              This reset link has expired or was already used. Please request a new one.
            </p>
            <Link href="/account/sign-in" className="inline-flex items-center h-12 px-space-lg mt-space-lg rounded-full bg-primary text-on-primary font-label-lg text-label-lg">
              Back to sign in
            </Link>
          </>
        ) : (
          <form onSubmit={submit} className="space-y-space-md mt-space-lg">
            {[
              { label: 'New password', value: password, set: setPassword },
              { label: 'Confirm new password', value: confirm, set: setConfirm },
            ].map((f) => (
              <label key={f.label} className="block">
                <span className="block font-label-md text-label-md text-on-surface mb-1">{f.label}</span>
                <span className="relative block">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
                  <input type="password" required autoComplete="new-password" value={f.value} onChange={(e) => f.set(e.target.value)} className={field} />
                </span>
              </label>
            ))}
            {error && (
              <p role="alert" className="p-space-sm rounded bg-error-container text-on-error-container font-body-sm text-body-sm">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className="w-full h-12 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg disabled:opacity-60">
              {busy ? 'Saving…' : 'Save new password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
