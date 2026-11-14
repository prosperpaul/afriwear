'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, BadgeCheck, Eye, EyeOff, Globe2, Lock, Mail, MailCheck, ShieldCheck, ShoppingBag, User } from 'lucide-react';
import { countries } from '@/data/products';
import { accountsEnabled, getSupabase } from '@/lib/supabase/client';
import { useUser } from './useUser';

type Mode = 'signin' | 'signup' | 'forgot';

const field =
  'w-full h-12 rounded-full bg-surface-container-low pl-11 pr-space-md text-on-surface font-body-md text-body-md ' +
  'placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50';
const labelClass = 'block font-label-md text-label-md text-on-surface mb-1';

// 0–4 score: length, mixed case, numbers, symbols.
function passwordScore(pw: string): number {
  if (!pw) return 0;
  let score = pw.length >= 8 ? 1 : 0;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return pw.length < 8 ? Math.min(score, 1) : score;
}
const strengthLabel = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];

// Turn Supabase's error messages into friendlier text.
function friendly(message: string): string {
  if (/invalid login credentials/i.test(message)) return 'That email and password don’t match. Please try again.';
  if (/email not confirmed/i.test(message)) return 'Please confirm your email first. Check your inbox for our link.';
  if (/already registered|already been registered/i.test(message)) return 'There’s already an account with this email. Try signing in instead.';
  if (/rate limit|too many/i.test(message)) return 'Too many attempts. Please wait a minute and try again.';
  if (/fetch|network|load failed/i.test(message)) return 'We couldn’t reach the sign-in service. Please check your connection and try again.';
  return message;
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function AuthPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, loading } = useUser();

  const [mode, setMode] = useState<Mode>(params.get('mode') === 'signup' ? 'signup' : 'signin');
  const [form, setForm] = useState({ name: '', country: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Already signed in: go to the account page.
  useEffect(() => {
    if (!loading && user) router.replace('/account');
  }, [loading, user, router]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const switchMode = (next: Mode) => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  const score = passwordScore(form.password);

  const google = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${origin}/account` },
    });
    if (error) setError(friendly(error.message));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (error) throw error;
        router.replace('/account');
      } else if (mode === 'signup') {
        if (score < 2) throw new Error('Please choose a stronger password: at least 8 characters with letters and numbers.');
        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: { full_name: form.name.trim(), country: form.country },
            emailRedirectTo: `${origin}/account`,
          },
        });
        if (error) throw error;
        if (data.session) router.replace('/account');
        else setNotice(`We've sent a confirmation link to ${form.email}. Open it to activate your account.`);
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(form.email, {
          redirectTo: `${origin}/account/reset-password`,
        });
        if (error) throw error;
        setNotice(`If there's an account for ${form.email}, we've sent a link to reset your password.`);
      }
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : 'Something went wrong. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const titles: Record<Mode, [string, string]> = {
    signin: ['Welcome back.', 'Sign in to see your account and order faster at checkout.'],
    signup: ['Create your account.', 'Save your details for faster checkout and keep track of your AfriWear orders.'],
    forgot: ['Reset your password.', 'Enter your email and we’ll send you a link to choose a new password.'],
  };

  return (
    <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-lg lg:py-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
      {/* Left: heritage visual */}
      <aside className="hidden lg:flex lg:col-span-5 relative flex-col gap-space-lg p-space-lg rounded-lg bg-surface-container-low shadow-sm overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
        <div className="relative flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm uppercase tracking-widest">
            Your AfriWear account
          </span>
          <span className="flex items-center gap-1 font-label-sm text-label-sm text-secondary uppercase tracking-wider">
            <BadgeCheck size={16} /> Authentic wear
          </span>
        </div>
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
          <Image src="/images/account.jpg" alt="A couple wearing gold Kente cloth" fill priority sizes="40vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-transparent to-transparent" />
          <div className="absolute bottom-space-md left-space-md right-space-md text-surface">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">West Africa · Ghana</span>
            <p className="font-headline-md text-headline-md mt-1">Kente, the cloth of kings</p>
          </div>
        </div>
        <p className="relative font-headline-sm text-[22px] italic text-on-surface leading-relaxed">
          “Save your details, check out faster and keep your favourite pieces close.”
        </p>
        <div className="relative grid grid-cols-3 gap-space-sm">
          {[
            { icon: Globe2, title: '54 countries', text: 'One collection' },
            { icon: ShoppingBag, title: 'Faster checkout', text: 'Details saved' },
            { icon: ShieldCheck, title: 'Secure', text: 'Encrypted sign-in' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-space-sm rounded-2xl bg-surface text-center shadow-sm">
              <Icon size={18} className="mx-auto text-primary" />
              <p className="font-label-md text-label-md text-on-surface mt-1">{title}</p>
              <p className="font-body-sm text-[12px] text-on-surface-variant">{text}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* Right: form card */}
      <section className="lg:col-span-7 flex justify-center">
        <div className="w-full max-w-xl bg-surface-container-lowest rounded-lg p-space-md sm:p-space-xl shadow-lg">
          {!accountsEnabled && (
            <div role="status" className="mb-space-lg p-space-md rounded bg-secondary-fixed/60 font-body-sm text-body-sm text-on-surface">
              <strong>Accounts are being set up.</strong> Sign-in isn&apos;t switched on yet, but you can
              still shop and check out as normal.
            </div>
          )}

          {mode !== 'forgot' && (
            <div role="tablist" className="grid grid-cols-2 p-1 rounded-full bg-surface-container-low mb-space-lg">
              {(['signin', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={`h-11 rounded-full font-label-md text-label-md transition-colors ${
                    mode === m ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {m === 'signin' ? 'Sign in' : 'Create account'}
                </button>
              ))}
            </div>
          )}

          <h1 className="font-display-md-mobile text-display-md-mobile md:font-display-md md:text-display-md text-on-surface">
            {titles[mode][0]}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs mb-space-lg">{titles[mode][1]}</p>

          {notice ? (
            <div className="p-space-lg rounded-2xl bg-tertiary-fixed/40 text-center">
              <MailCheck size={36} className="mx-auto text-tertiary" />
              <p className="font-body-md text-body-md text-on-surface mt-space-sm">{notice}</p>
              <button onClick={() => switchMode('signin')} className="mt-space-md font-label-md text-label-md text-primary hover:underline">
                Back to sign in
              </button>
            </div>
          ) : (
            <>
              {mode !== 'forgot' && (
                <>
                  <button
                    type="button"
                    onClick={google}
                    disabled={!accountsEnabled}
                    className="w-full h-12 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-50 disabled:pointer-events-none"
                  >
                    <GoogleIcon /> Continue with Google
                  </button>
                  <div className="flex items-center gap-space-sm my-space-lg">
                    <span className="flex-1 h-px bg-outline-variant/50" />
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">or use your email</span>
                    <span className="flex-1 h-px bg-outline-variant/50" />
                  </div>
                </>
              )}

              <form onSubmit={submit} className="space-y-space-md">
                <fieldset disabled={!accountsEnabled || busy} className="space-y-space-md">
                  {mode === 'signup' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                      <label className="block">
                        <span className={labelClass}>Full name</span>
                        <span className="relative block">
                          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
                          <input required autoComplete="name" value={form.name} onChange={set('name')} className={field} />
                        </span>
                      </label>
                      <label className="block">
                        <span className={labelClass}>Country you live in</span>
                        <span className="relative block">
                          <Globe2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
                          <input
                            required
                            list="account-countries"
                            autoComplete="country-name"
                            value={form.country}
                            onChange={set('country')}
                            className={field}
                          />
                          <datalist id="account-countries">
                            {[...countries.filter((c) => c !== 'All'), 'United Kingdom', 'United States', 'Canada', 'France', 'Germany'].map((c) => (
                              <option key={c} value={c} />
                            ))}
                          </datalist>
                        </span>
                      </label>
                    </div>
                  )}

                  <label className="block">
                    <span className={labelClass}>Email address</span>
                    <span className="relative block">
                      <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
                      <input type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={field} />
                    </span>
                  </label>

                  {mode !== 'forgot' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="password" className="font-label-md text-label-md text-on-surface">Password</label>
                        {mode === 'signin' && (
                          <button type="button" onClick={() => switchMode('forgot')} className="font-label-md text-label-md text-primary hover:underline">
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <span className="relative block">
                        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          minLength={mode === 'signup' ? 8 : undefined}
                          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                          value={form.password}
                          onChange={set('password')}
                          className={`${field} pr-12`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </span>
                      {mode === 'signup' && form.password && (
                        <div className="mt-space-sm" aria-live="polite">
                          <div className="grid grid-cols-4 gap-1">
                            {[1, 2, 3, 4].map((n) => (
                              <span
                                key={n}
                                className={`h-1.5 rounded-full ${
                                  score >= n ? (score <= 1 ? 'bg-error' : score === 2 ? 'bg-secondary-container' : 'bg-tertiary') : 'bg-surface-container-high'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                            Password strength: {strengthLabel[score]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="p-space-sm rounded bg-error-container text-on-error-container font-body-sm text-body-sm">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-14 rounded-full bg-primary-container hover:bg-primary text-on-primary font-headline-sm text-[19px] flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-60"
                  >
                    {busy
                      ? 'Please wait…'
                      : mode === 'signin'
                        ? 'Sign in'
                        : mode === 'signup'
                          ? 'Create my account'
                          : 'Send reset link'}
                    {!busy && <ArrowRight size={18} />}
                  </button>
                </fieldset>
              </form>

              <p className="text-center font-body-sm text-body-sm text-on-surface-variant mt-space-md">
                {mode === 'signin' ? (
                  <>
                    New to AfriWear?{' '}
                    <button onClick={() => switchMode('signup')} className="font-label-md text-label-md text-primary hover:underline">
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    {mode === 'signup' ? 'Already have an account?' : 'Remembered it?'}{' '}
                    <button onClick={() => switchMode('signin')} className="font-label-md text-label-md text-primary hover:underline">
                      Sign in
                    </button>
                  </>
                )}
              </p>
            </>
          )}

          <div className="mt-space-lg p-space-sm rounded-full bg-surface-container-low flex flex-wrap items-center justify-center gap-x-space-md gap-y-1 font-label-sm text-label-sm text-on-surface-variant">
            <span className="flex items-center gap-1">
              <ShieldCheck size={15} /> Encrypted sign-in
            </span>
            <span className="flex items-center gap-1">
              <Lock size={15} /> Passwords never stored in plain text
            </span>
            <span className="flex items-center gap-1">
              <Mail size={15} /> No spam
            </span>
          </div>
          <p className="text-center font-body-sm text-[12px] text-outline mt-space-sm">
            You don&apos;t need an account to shop: <Link href="/shop" className="underline">continue as a guest</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
