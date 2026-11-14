'use client';

import { useState } from 'react';
import { Check, ClipboardCopy, Mail, Send } from 'lucide-react';
import { countries } from '@/data/products';
import { contactEmail, mailto } from '@/data/site';

const crafts = [
  'Hand-woven textiles (Kente, Aso Oke, etc.)',
  'Tailoring and ready-to-wear',
  'Embroidery',
  'Dyeing (indigo, adire, bogolan, etc.)',
  'Beadwork and adornments',
  'Other',
];
const experience = ['Less than 2 years', '2–5 years', '5–10 years', 'More than 10 years'];

const field =
  'w-full h-12 rounded-full bg-surface-container-low px-space-md text-on-surface font-body-md text-body-md ' +
  'placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary';
const label = 'block font-label-sm text-label-sm text-on-surface mb-1 uppercase tracking-wider';

const empty = {
  name: '',
  brand: '',
  country: '',
  craft: '',
  experience: '',
  portfolio: '',
  phone: '',
  email: '',
  about: '',
  agree: false,
};

export default function VendorApplication() {
  const [form, setForm] = useState(empty);
  const [sentBody, setSentBody] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const text = (key: Exclude<keyof typeof empty, 'agree'>) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      'VENDOR APPLICATION',
      '',
      `Name: ${form.name}`,
      `Brand / workshop: ${form.brand}`,
      `Country: ${form.country}`,
      `Craft: ${form.craft}`,
      `Experience: ${form.experience}`,
      `Portfolio / Instagram: ${form.portfolio || 'not provided'}`,
      `Phone / WhatsApp: ${form.phone}`,
      `Email: ${form.email}`,
      '',
      'About my work:',
      form.about.trim() || '(not provided)',
      '',
      'I confirm my pieces are authentic and made by me or my workshop.',
    ].join('\n');
    setSentBody(body);
    window.location.href = mailto(`Vendor application: ${form.brand || form.name}`, body);
  };

  if (sentBody) {
    return (
      <div className="text-center py-space-lg">
        <div className="w-16 h-16 mx-auto rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mb-space-md">
          <Mail size={30} />
        </div>
        <h3 className="font-headline-md text-headline-md text-on-surface">Almost done: send the email</h3>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mt-space-sm">
          Your email app should have opened with your application to {contactEmail}. Press send
          and we&apos;ll be in touch to talk about your work.
        </p>
        <div className="flex flex-col sm:flex-row gap-space-sm justify-center mt-space-lg">
          <a
            href={mailto(`Vendor application: ${form.brand || form.name}`, sentBody)}
            className="h-12 px-space-lg rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2"
          >
            <Mail size={18} /> Open email again
          </a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(sentBody);
                setCopied(true);
              } catch {
                // Clipboard blocked.
              }
            }}
            className="h-12 px-space-lg rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-2"
          >
            {copied ? <Check size={18} /> : <ClipboardCopy size={18} />} {copied ? 'Copied' : 'Copy application'}
          </button>
        </div>
        <button type="button" onClick={() => setSentBody(null)} className="mt-space-md font-label-md text-label-md text-primary hover:underline">
          Edit my application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
      <label className="block">
        <span className={label}>Full name</span>
        <input required autoComplete="name" className={field} {...text('name')} />
      </label>
      <label className="block">
        <span className={label}>Brand or workshop name</span>
        <input required autoComplete="organization" className={field} {...text('brand')} />
      </label>
      <label className="block">
        <span className={label}>Country</span>
        <select required className={`${field} cursor-pointer`} {...text('country')}>
          <option value="" disabled>
            Select your country
          </option>
          {countries
            .filter((c) => c !== 'All')
            .map((c) => (
              <option key={c}>{c}</option>
            ))}
          <option>Outside Africa (diaspora designer)</option>
        </select>
      </label>
      <label className="block">
        <span className={label}>Main craft</span>
        <select required className={`${field} cursor-pointer`} {...text('craft')}>
          <option value="" disabled>
            Select your craft
          </option>
          {crafts.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Years of experience</span>
        <select required className={`${field} cursor-pointer`} {...text('experience')}>
          <option value="" disabled>
            Select
          </option>
          {experience.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>
          Portfolio or Instagram link <span className="normal-case tracking-normal text-outline font-normal">(optional)</span>
        </span>
        <input type="url" placeholder="https://instagram.com/yourbrand" className={field} {...text('portfolio')} />
      </label>
      <label className="block">
        <span className={label}>Phone / WhatsApp</span>
        <input type="tel" required autoComplete="tel" placeholder="+233 20 000 0000" className={field} {...text('phone')} />
      </label>
      <label className="block">
        <span className={label}>Email</span>
        <input type="email" required autoComplete="email" className={field} {...text('email')} />
      </label>
      <label className="block md:col-span-2">
        <span className={label}>
          Tell us about your work <span className="normal-case tracking-normal text-outline font-normal">(optional)</span>
        </span>
        <textarea
          rows={4}
          placeholder="What you make, your techniques and materials, and roughly how many pieces you can make each month."
          className="w-full rounded bg-surface-container-low px-space-md py-3 text-on-surface font-body-md text-body-md placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary"
          {...text('about')}
        />
      </label>
      <label className="md:col-span-2 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.agree}
          onChange={(e) => setForm((f) => ({ ...f, agree: e.target.checked }))}
          className="mt-1 w-4 h-4 accent-primary cursor-pointer"
        />
        <span className="font-body-sm text-body-sm text-on-surface-variant">
          I confirm that my pieces are authentic and made by me or my workshop.
        </span>
      </label>
      <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-space-md pt-space-sm">
        <button
          type="submit"
          className="h-14 px-space-xl rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <Send size={18} /> Send my application
        </button>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Opens your email app with your application to {contactEmail}.
        </p>
      </div>
    </form>
  );
}
