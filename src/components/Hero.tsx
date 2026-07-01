// Landing hero shown above the catalogue. Mirrors the AfriWear banner:
// "Online Shop — African Traditional Wears" with a Shop Now call to action.

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="bg-gradient-to-br from-amber-100 via-orange-100 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-orange-700 font-semibold tracking-wide uppercase text-sm mb-3">
            Online Shop
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-amber-950 leading-tight">
            African Traditional Wears
          </h2>
          <p className="mt-4 text-lg text-amber-900/80">
            Authentic cultural fashion from across the continent — Dashiki, Kente,
            Agbada, Boubou, Kitenge and more. Every piece carries its heritage.
          </p>
          <button
            onClick={onShopNow}
            className="mt-8 inline-block bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition shadow-lg"
          >
            Shop Now
          </button>
          <p className="mt-6 text-sm text-amber-900/70">
            🌍 Celebrating Africa, one outfit at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
