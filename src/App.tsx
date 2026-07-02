import { useState } from 'react';
import type { Product } from './types/product';
import { sampleProducts, countries, categories, priceRanges } from './data/products';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';

function App() {
  // UI state lives here; cart state lives in the Redux store.
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0].label);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProducts = sampleProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === 'All' || product.country === selectedCountry;
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const priceRange = priceRanges.find((range) => range.label === selectedPriceRange);
    const matchesPrice = priceRange ? priceRange.test(product.price) : true;
    return matchesSearch && matchesCountry && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen flex flex-col bg-sand-light">
      <Header
        onCartClick={() => setShowCart(true)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      <Hero
        onShopNow={() =>
          document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
        }
      />

      <TrustBar />

      <main id="catalogue" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <p className="text-terracotta font-medium tracking-[0.2em] uppercase text-xs mb-2">
            The Collection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-espresso">
            Traditional Wear, Curated
          </h2>
          <p className="text-espresso/60 mt-3 max-w-xl mx-auto">
            {filteredProducts.length} authentic{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'} from across the continent.
          </p>
        </div>

        <Filters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPriceRange={selectedPriceRange}
          onPriceRangeChange={setSelectedPriceRange}
          countries={countries}
          categories={categories}
          priceRangeLabels={priceRanges.map((range) => range.label)}
          mobileMenuOpen={mobileMenuOpen}
        />

        <ProductGrid products={filteredProducts} onSelect={setSelectedProduct} />
      </main>

      <Footer />

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      {showCart && <CartSidebar onClose={() => setShowCart(false)} />}
    </div>
  );
}

export default App;
