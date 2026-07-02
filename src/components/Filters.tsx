import { Search } from 'lucide-react';

interface FiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCountry: string;
  onCountryChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedPriceRange: string;
  onPriceRangeChange: (value: string) => void;
  countries: string[];
  categories: string[];
  priceRangeLabels: string[];
  mobileMenuOpen: boolean;
}

const selectClass =
  'w-full md:w-auto px-4 py-2.5 bg-white border border-espresso/15 rounded-full text-espresso ' +
  'focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta cursor-pointer';

export default function Filters({
  searchTerm,
  onSearchChange,
  selectedCountry,
  onCountryChange,
  selectedCategory,
  onCategoryChange,
  selectedPriceRange,
  onPriceRangeChange,
  countries,
  categories,
  priceRangeLabels,
  mobileMenuOpen,
}: FiltersProps) {
  return (
    <div className="mb-10 space-y-4">
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-espresso/40"
          size={20}
        />
        <input
          type="text"
          placeholder="Search for a dashiki, kente, agbada…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-espresso/15 rounded-full text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
        />
      </div>

      <div className={`${mobileMenuOpen ? 'grid grid-cols-1' : 'hidden'} md:flex gap-3`}>
        <select value={selectedCountry} onChange={(e) => onCountryChange(e.target.value)} className={selectClass}>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country === 'All' ? 'All countries' : country}
            </option>
          ))}
        </select>

        <select value={selectedCategory} onChange={(e) => onCategoryChange(e.target.value)} className={selectClass}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'All' ? 'All categories' : category}
            </option>
          ))}
        </select>

        <select value={selectedPriceRange} onChange={(e) => onPriceRangeChange(e.target.value)} className={selectClass}>
          {priceRangeLabels.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
