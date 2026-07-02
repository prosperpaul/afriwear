// Landing hero shown above the catalogue. Mirrors the AfriWear banner:
// "Online Shop — African Traditional Wears" with a Shop Now call to action.

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-espresso text-sand-light">
      {/* Subtle African pattern wash */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: 'url(/pattern.svg)', backgroundSize: '80px 80px' }}
      />
      {/* Warm glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-terracotta/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-gold font-medium tracking-[0.2em] uppercase text-xs sm:text-sm mb-5">
            <span className="h-px w-8 bg-gold" /> Online Shop
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.05]">
            African Traditional
            <br />
            <span className="text-gold">Wear, Reimagined</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-sand/80 max-w-xl leading-relaxed">
            Authentic cultural fashion from across the continent — Dashiki, Kente,
            Agbada, Boubou, Kitenge and more. Every piece carries its heritage,
            handcrafted by talented African artisans.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={onShopNow}
              className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-3.5 rounded-full font-semibold transition shadow-lg shadow-terracotta/30"
            >
              Shop the Collection
            </button>
            <span className="text-sm text-sand/70">
              🌍 12 styles · 7 countries · one heritage
            </span>
          </div>
        </div>
      </div>
      <div className="relative h-1.5 kente-strip" />
    </section>
  );
}
