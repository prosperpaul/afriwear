'use client';

import { useState } from 'react';
import { MapPin, Pencil, Phone, Plus, Star, Trash2 } from 'lucide-react';
import {
  MAX_ADDRESSES, addressLines, emptyAddress, newAddressId, saveAddresses, type SavedAddress,
} from './addresses';

const field =
  'w-full h-12 rounded-full bg-surface-container-low px-space-md text-on-surface font-body-md text-body-md ' +
  'focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary';

type Draft = Omit<SavedAddress, 'id'> & { id?: string };

export default function AddressesPanel({ addresses }: { addresses: SavedAddress[] }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const commit = async (list: SavedAddress[]) => {
    setBusy(true);
    setError(null);
    const err = await saveAddresses(list);
    setBusy(false);
    if (err) setError(err);
    return !err;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const clean = Object.fromEntries(
      Object.entries(draft).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
    ) as Draft;
    const saved: SavedAddress = { ...clean, id: draft.id ?? newAddressId() };
    const list = draft.id
      ? addresses.map((a) => (a.id === draft.id ? saved : a))
      : [...addresses, saved];
    if (await commit(list)) setDraft(null);
  };

  const remove = (id: string) => {
    if (window.confirm('Delete this address?')) commit(addresses.filter((a) => a.id !== id));
  };
  const makeDefault = (id: string) => {
    const a = addresses.find((x) => x.id === id);
    if (a) commit([a, ...addresses.filter((x) => x.id !== id)]);
  };

  const input = (key: keyof Omit<SavedAddress, 'id'>) => ({
    value: draft?.[key] ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setDraft((d) => (d ? { ...d, [key]: e.target.value } : d)),
    className: field,
  });

  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Saved addresses</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Your default address fills in checkout for you. Saved to your account.
          </p>
        </div>
        {!draft && addresses.length < MAX_ADDRESSES && (
          <button
            onClick={() => setDraft({ ...emptyAddress, label: addresses.length ? 'Other' : 'Home' })}
            className="self-start h-11 px-space-md rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-2"
          >
            <Plus size={18} /> Add address
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="p-space-sm rounded bg-error-container text-on-error-container font-body-sm text-body-sm">
          {error}
        </p>
      )}

      {draft && (
        <form onSubmit={submit} className="bg-surface-container-lowest rounded-2xl p-space-md lg:p-space-lg shadow-md grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <h3 className="sm:col-span-2 font-headline-sm text-headline-sm text-on-surface">
            {draft.id ? 'Edit address' : 'New address'}
          </h3>
          <Label text="Name for this address (e.g. Home, Work)">
            <input required maxLength={30} {...input('label')} />
          </Label>
          <Label text="Phone / WhatsApp (with country code)">
            <input required type="tel" autoComplete="tel" {...input('phone')} />
          </Label>
          <Label text="First name">
            <input required autoComplete="given-name" {...input('firstName')} />
          </Label>
          <Label text="Last name">
            <input required autoComplete="family-name" {...input('lastName')} />
          </Label>
          <Label text="Address" wide>
            <input required autoComplete="address-line1" {...input('address1')} />
          </Label>
          <Label text="Apartment, suite, etc. (optional)" wide>
            <input autoComplete="address-line2" {...input('address2')} />
          </Label>
          <Label text="City">
            <input required autoComplete="address-level2" {...input('city')} />
          </Label>
          <Label text="State / region (optional)">
            <input autoComplete="address-level1" {...input('state')} />
          </Label>
          <Label text="Postcode (optional)">
            <input autoComplete="postal-code" {...input('postcode')} />
          </Label>
          <Label text="Country">
            <input required autoComplete="country-name" {...input('country')} />
          </Label>
          <div className="sm:col-span-2 flex flex-wrap gap-space-sm">
            <button
              type="submit"
              disabled={busy}
              className="h-12 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg disabled:opacity-60"
            >
              {busy ? 'Saving…' : 'Save address'}
            </button>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="h-12 px-space-lg rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !draft ? (
        <div className="bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm text-center flex flex-col items-center gap-space-sm">
          <MapPin size={40} className="text-outline-variant" />
          <p className="font-body-md text-body-md text-on-surface-variant">No saved addresses yet.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {addresses.map((a, i) => (
            <li key={a.id} className="bg-surface-container-low rounded-2xl p-space-md shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary text-on-tertiary font-label-sm text-label-sm uppercase tracking-wider flex items-center gap-1">
                  <MapPin size={12} /> {a.label}
                </span>
                {i === 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                    Default
                  </span>
                )}
              </div>
              <p className="font-headline-sm text-headline-sm text-on-surface">
                {a.firstName} {a.lastName}
              </p>
              <address className="not-italic font-body-sm text-body-sm text-on-surface bg-surface-container-lowest rounded-2xl p-space-md shadow-sm">
                {addressLines(a).map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
                <span className="flex items-center gap-1.5 mt-space-sm text-on-surface-variant">
                  <Phone size={14} /> {a.phone}
                </span>
              </address>
              <div className="flex flex-wrap gap-2 pt-2 mt-auto border-t border-outline-variant/30">
                <SmallButton onClick={() => setDraft(a)} disabled={busy}>
                  <Pencil size={14} /> Edit
                </SmallButton>
                {i > 0 && (
                  <SmallButton onClick={() => makeDefault(a.id)} disabled={busy}>
                    <Star size={14} /> Make default
                  </SmallButton>
                )}
                <SmallButton onClick={() => remove(a.id)} disabled={busy} danger>
                  <Trash2 size={14} /> Delete
                </SmallButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Label({ text, wide, children }: { text: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${wide ? 'sm:col-span-2' : ''}`}>
      <span className="block font-label-md text-label-md text-on-surface mb-1">{text}</span>
      {children}
    </label>
  );
}

function SmallButton({
  children, danger, ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { danger?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={`px-3 py-1.5 rounded-full font-label-sm text-label-sm flex items-center gap-1 disabled:opacity-50 ${
        danger ? 'text-error hover:bg-error-container' : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
      }`}
    >
      {children}
    </button>
  );
}
