'use client';

import { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  Banknote, Bell, Check, Download, KeyRound, LogOut, Mail, MessageCircle, Ruler, ShieldCheck, Trash2, UserRound,
} from 'lucide-react';
import { getSupabase } from '@/lib/supabase/client';
import { contactEmail, mailto } from '@/data/site';
import { loadOrderHistory } from '../checkout/order';
import { addressesOf } from './addresses';
import { currencies, preferencesOf, type Preferences } from './preferences';

const field =
  'w-full h-12 rounded-full bg-surface-container-lowest px-space-md text-on-surface font-body-md text-body-md ' +
  'focus:outline-none focus:ring-2 focus:ring-primary';

interface Profile {
  name: string;
  country: string;
}

const profileOf = (user: User): Profile => ({
  name: (user.user_metadata?.full_name as string) ?? '',
  country: (user.user_metadata?.country as string) ?? '',
});

export default function SettingsPanel({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [profile, setProfile] = useState<Profile>(() => profileOf(user));
  const [prefs, setPrefs] = useState<Preferences>(() => preferencesOf(user));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const original = { profile: profileOf(user), prefs: preferencesOf(user) };
  const dirty =
    JSON.stringify({ profile, prefs }) !== JSON.stringify(original);

  const setPref = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPrefs((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };
  const setProfileField = (key: keyof Profile) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile((p) => ({ ...p, [key]: e.target.value }));
    setSaved(false);
  };

  const save = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    setSaving(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: profile.name.trim(), country: profile.country.trim(), preferences: prefs },
    });
    setSaving(false);
    if (error) setError(error.message);
    else setSaved(true);
  };

  const discard = () => {
    setProfile(original.profile);
    setPrefs(original.prefs);
    setError(null);
  };

  const providers = new Set((user.identities ?? []).map((i) => i.provider));
  if (user.app_metadata?.provider) providers.add(user.app_metadata.provider as string);

  const downloadData = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      profile: { ...profileOf(user), email: user.email, accountCreated: user.created_at },
      preferences: preferencesOf(user),
      addresses: addressesOf(user),
      ordersOnThisDevice: loadOrderHistory().map((o) => ({
        ref: o.ref, placedAt: o.placedAt, items: o.items, delivery: o.form, sentToAfriWear: o.emailSent,
      })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'afriwear-my-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-space-lg">
      <div>
        <h2 className="font-headline-md text-headline-md text-on-surface">Settings</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Your details and how you&apos;d like to shop. These fill in checkout and go with your orders.
        </p>
      </div>

      {/* Profile */}
      <Card icon={UserRound} kicker="Profile" title="Your details">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <label className="block">
            <span className="block font-label-md text-label-md text-on-surface mb-1">Full name</span>
            <input autoComplete="name" value={profile.name} onChange={setProfileField('name')} className={field} />
          </label>
          <label className="block">
            <span className="block font-label-md text-label-md text-on-surface mb-1">Country you live in</span>
            <input autoComplete="country-name" value={profile.country} onChange={setProfileField('country')} className={field} />
          </label>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm flex items-center gap-1.5">
          <Mail size={14} /> {user.email}
        </p>
      </Card>

      {/* Currency */}
      <Card icon={Banknote} kicker="Paying" title="Currency you'd like to pay in">
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
          Prices on the site are in US dollars. We add your choice to your order, and when we confirm it
          we&apos;ll tell you which payment options we can offer in that currency.
        </p>
        <div role="radiogroup" aria-label="Currency" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-sm">
          {currencies.map((c) => {
            const on = prefs.currency === c.code;
            return (
              <button
                key={c.code}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPref('currency', c.code)}
                className={`flex items-center gap-2 p-space-sm rounded-xl text-left transition-colors ${
                  on ? 'bg-primary-fixed ring-2 ring-primary' : 'bg-surface-container-lowest hover:bg-surface-container'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 shrink-0 ${on ? 'border-primary bg-primary shadow-[inset_0_0_0_2px_white]' : 'border-outline'}`}
                />
                <span className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface">{c.code}</span>
                  <span className="font-label-sm text-[10px] text-on-surface-variant truncate">{c.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Fit and contact */}
      <Card icon={Ruler} kicker="Fit and contact" title="Measurements and order updates">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div>
            <span className="block font-label-md text-label-md text-on-surface mb-1">Size guide measurements</span>
            <Segmented
              label="Size guide measurements"
              value={prefs.units}
              options={[
                { value: 'cm', label: 'Centimetres' },
                { value: 'in', label: 'Inches' },
              ]}
              onChange={(v) => setPref('units', v)}
            />
            <p className="font-label-sm text-label-sm text-outline mt-1">Used in the size guide on every product.</p>
          </div>
          <div>
            <span className="block font-label-md text-label-md text-on-surface mb-1">Contact me about orders by</span>
            <Segmented
              label="Contact me about orders by"
              value={prefs.contact}
              options={[
                { value: 'email', label: 'Email' },
                { value: 'whatsapp', label: 'WhatsApp' },
              ]}
              onChange={(v) => setPref('contact', v)}
            />
            <p className="font-label-sm text-label-sm text-outline mt-1">
              {prefs.contact === 'whatsapp'
                ? 'We use the phone number you give at checkout.'
                : 'We reply to the email on your order.'}
            </p>
          </div>
        </div>
      </Card>

      {/* Emails */}
      <Card icon={Bell} kicker="Emails" title="What we send you">
        <ul className="flex flex-col gap-space-sm">
          <ToggleRow
            title="New arrivals and stories"
            text="Occasional emails about new pieces and the makers behind them. Unsubscribe any time."
            on={prefs.news}
            onChange={(v) => setPref('news', v)}
          />
          <ToggleRow
            title="Order emails"
            text="Confirmations and updates about orders you place. Always on, so you never miss a step."
            on
            locked
          />
        </ul>
      </Card>

      {/* Security */}
      <Card icon={ShieldCheck} kicker="Security" title="Sign-in and your data">
        {providers.has('email') && <PasswordForm />}

        <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider mt-space-md mb-space-sm">
          How you sign in
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          {[
            { id: 'email', label: 'Email and password' },
            { id: 'google', label: 'Google' },
          ].map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2 p-space-sm rounded-xl bg-surface-container-lowest">
              <span className="font-label-md text-label-md text-on-surface">{p.label}</span>
              {providers.has(p.id) ? (
                <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm flex items-center gap-1">
                  <Check size={12} /> Connected
                </span>
              ) : (
                <span className="font-label-sm text-label-sm text-outline">Not used</span>
              )}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mt-space-md pt-space-md border-t border-outline-variant/30">
          <div>
            <h4 className="font-label-md text-label-md text-on-surface">Your data</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Download your details, addresses and orders, or ask us to delete your account.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={downloadData}
              className="px-space-md h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-1.5"
            >
              <Download size={16} /> Download
            </button>
            <a
              href={mailto(
                'Please delete my AfriWear account',
                `Hello AfriWear,\n\nPlease delete my account and the data linked to it.\n\nAccount email: ${user.email}\n`,
              )}
              className="px-space-md h-10 rounded-full text-error hover:bg-error-container font-label-md text-label-md flex items-center gap-1.5"
            >
              <Trash2 size={16} /> Delete account
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="mt-space-md h-11 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-2"
        >
          <LogOut size={18} /> Sign out
        </button>
      </Card>

      {/* Save bar */}
      {(dirty || saved || error) && (
        <div className="sticky bottom-4 z-30 rounded-full bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-8px_24px_-4px_rgba(43,22,10,0.12)] p-2 pl-space-md flex items-center justify-between gap-space-sm">
          <span role="status" className="font-label-md text-label-md text-on-surface-variant flex items-center gap-2 min-w-0">
            {error ? (
              <span className="text-error truncate">{error}</span>
            ) : dirty ? (
              <>
                <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" /> Unsaved changes
              </>
            ) : (
              <>
                <Check size={16} className="text-tertiary" /> Saved
              </>
            )}
          </span>
          {dirty && (
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={discard}
                className="h-10 px-space-md rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={save}
                disabled={saving}
                className="h-10 px-space-md rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md disabled:opacity-60"
              >
                {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          )}
        </div>
      )}

      <p className="font-body-sm text-body-sm text-on-surface-variant">
        Questions about your account? Email{' '}
        <a href={`mailto:${contactEmail}`} className="text-primary underline">
          {contactEmail}
        </a>
        .
      </p>
    </div>
  );
}

function Card({
  icon: Icon, kicker, title, children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-surface-container-low rounded-2xl p-space-md lg:p-space-lg shadow-sm">
      <div className="flex items-start gap-space-sm mb-space-md">
        <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
          <Icon size={20} />
        </span>
        <div>
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">{kicker}</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">{title}</h3>
        </div>
      </div>
      {children}
    </section>
  );
}

function Segmented<T extends string>({
  label, value, options, onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex p-1 rounded-full bg-surface-container-lowest shadow-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`px-space-md h-10 rounded-full font-label-md text-label-md flex items-center gap-1.5 ${
            value === o.value ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {o.value === 'whatsapp' && <MessageCircle size={15} />}
          {o.value === 'email' && <Mail size={15} />}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ToggleRow({
  title, text, on, onChange, locked,
}: {
  title: string;
  text: string;
  on: boolean;
  onChange?: (v: boolean) => void;
  locked?: boolean;
}) {
  return (
    <li className="flex items-center justify-between gap-space-md p-space-sm rounded-xl bg-surface-container-lowest">
      <div>
        <p className="font-label-md text-label-md text-on-surface">{title}</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{text}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={title}
        disabled={locked}
        onClick={() => onChange?.(!on)}
        className={`relative w-12 h-7 rounded-full shrink-0 transition-colors disabled:opacity-60 ${on ? 'bg-primary-container' : 'bg-outline-variant'}`}
      >
        <span
          className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-1'}`}
        />
      </button>
    </li>
  );
}

function PasswordForm() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setMessage({ ok: false, text: 'The two passwords don’t match.' });
      return;
    }
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setMessage(null);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      setMessage({ ok: false, text: error.message });
    } else {
      setPassword('');
      setConfirm('');
      setMessage({ ok: true, text: 'Password changed.' });
    }
  };

  return (
    <form onSubmit={submit} className="p-space-md rounded-xl bg-surface-container">
      <h4 className="font-label-md text-label-md text-on-surface flex items-center gap-1.5 mb-space-sm">
        <KeyRound size={16} /> Change password
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <label className="block">
          <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">New password</span>
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={field}
          />
        </label>
        <label className="block">
          <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Confirm new password</span>
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={field}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-space-sm mt-space-sm">
        <button
          type="submit"
          disabled={busy}
          className="h-10 px-space-md rounded-full bg-inverse-surface hover:bg-on-surface text-surface font-label-md text-label-md disabled:opacity-60"
        >
          {busy ? 'Changing…' : 'Change password'}
        </button>
        {message && (
          <span role="status" className={`font-body-sm text-body-sm ${message.ok ? 'text-tertiary' : 'text-error'}`}>
            {message.text}
          </span>
        )}
      </div>
    </form>
  );
}
