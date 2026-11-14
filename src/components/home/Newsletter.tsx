'use client';

import { useState } from 'react';
import { Mail, Lock, BellRing } from 'lucide-react';
import { mailto } from '@/data/site';

// No mailing-list service yet: submitting opens the visitor's email app with a
// pre-filled sign-up message. Swap for a real newsletter provider later.
export default function Newsletter() {
  const [email, setEmail] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = mailto(
      'Join the AfriWear Circle',
      `Please add ${email} to the AfriWear Circle mailing list.`,
    );
  };

  return (
    <section className="w-full px-margin-mobile lg:px-margin py-space-xl bg-surface">
      <div className="relative max-w-[1440px] mx-auto rounded-lg overflow-hidden bg-inverse-surface text-inverse-on-surface px-6 py-12 sm:p-12 lg:p-20 shadow-2xl">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-1.5 kente-strip" />

        <div className="relative max-w-3xl mx-auto text-center">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-bold">
            Stay connected
          </span>
          <h2 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-surface mt-2 mb-4 leading-tight">
            Join the AfriWear Circle
          </h2>
          <p className="font-body-md text-body-md md:text-body-lg text-surface-container-low max-w-xl mx-auto mb-space-lg">
            Be the first to hear about new pieces, artisan stories and launch offers.
          </p>

          <form
            onSubmit={submit}
            className="max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3 p-1.5 bg-surface/10 rounded-lg sm:rounded-full backdrop-blur-md mb-6"
          >
            <label className="flex items-center gap-3 w-full px-5 py-3 sm:py-0">
              <Mail size={20} className="text-outline-variant shrink-0" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                className="w-full bg-transparent font-body-md text-body-md text-surface placeholder:text-outline-variant focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full sm:w-auto shrink-0 h-12 px-8 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg whitespace-nowrap shadow-md transition-all hover:scale-105 active:scale-95"
            >
              Join the Circle
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-outline-variant font-body-sm text-body-sm">
            <span className="flex items-center gap-1.5">
              <Lock size={16} className="text-secondary-fixed" /> We never share your email
            </span>
            <span className="flex items-center gap-1.5">
              <BellRing size={16} className="text-secondary-fixed" /> Unsubscribe any time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
