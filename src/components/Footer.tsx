import { Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-espresso-dark text-sand/80">
      <div className="h-1.5 kente-strip" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-sand-light">
            Afri<span className="text-gold">Wear</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed max-w-xs">
            Celebrating African heritage, one outfit at a time. We connect you with
            authentic traditional wear and the artisans who craft it.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-espresso-light/60 hover:bg-terracotta flex items-center justify-center transition">
              <Instagram size={17} />
            </a>
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-espresso-light/60 hover:bg-terracotta flex items-center justify-center transition">
              <Twitter size={17} />
            </a>
            <a href="mailto:amakapaul4cbn@gmail.com" aria-label="Email" className="w-9 h-9 rounded-full bg-espresso-light/60 hover:bg-terracotta flex items-center justify-center transition">
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sand-light font-semibold mb-4">Shop by Country</h4>
          <ul className="space-y-2 text-sm">
            {['Nigeria', 'Ghana', 'Senegal', 'Kenya', 'Ethiopia', 'Morocco', 'South Africa'].map(
              (c) => (
                <li key={c} className="hover:text-gold transition cursor-pointer">
                  {c}
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-sand-light font-semibold mb-4">Are you a designer?</h4>
          <p className="text-sm leading-relaxed">
            Join AfriWear as a founding vendor — showcase your work to a pan-African
            audience, set your own prices, and keep 80–85% of every sale.
          </p>
          <a
            href="mailto:amakapaul4cbn@gmail.com"
            className="inline-block mt-4 bg-gold text-espresso-dark px-6 py-2.5 rounded-full font-semibold hover:bg-gold-light transition"
          >
            Become a Vendor
          </a>
        </div>
      </div>

      <div className="border-t border-sand/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-sand/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} AfriWear. All rights reserved.</span>
          <span>Founded by Chiamaka Prosper Nkwazema</span>
        </div>
      </div>
    </footer>
  );
}
