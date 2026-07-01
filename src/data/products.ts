import type { Product } from '../types/product';

// Sample catalogue for the MVP showcase.
// In Phase 2 this is replaced by data fetched from the AfriWear API,
// so the rest of the app only ever imports from here.
//
// NOTE: image URLs are free stock placeholders. If any fails to load the UI
// falls back to a branded tile (see utils/placeholder.ts). Replace these with
// real vendor product photos before launch.
export const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Dashiki Shirt',
    country: 'Nigeria',
    price: 45,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Vibrant traditional Nigerian dashiki with intricate embroidery',
  },
  {
    id: 2,
    name: 'Kente Cloth Dress',
    country: 'Ghana',
    price: 120,
    image: 'https://images.unsplash.com/photo-1564754943164-e83b2b81e8b3?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Authentic handwoven Kente cloth in traditional patterns',
  },
  {
    id: 3,
    name: 'Boubou Robe',
    country: 'Senegal',
    price: 85,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Elegant flowing Senegalese boubou with gold embroidery',
  },
  {
    id: 4,
    name: 'Kitenge Dress',
    country: 'Kenya',
    price: 65,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Colorful East African Kitenge print dress',
  },
  {
    id: 5,
    name: 'Agbada Set',
    country: 'Nigeria',
    price: 150,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Complete traditional Agbada with matching trousers and cap',
  },
  {
    id: 6,
    name: 'Kaftan Dress',
    country: 'Morocco',
    price: 95,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Luxurious North African kaftan with beaded details',
  },
  {
    id: 7,
    name: 'Isiagu Shirt',
    country: 'Nigeria',
    price: 70,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Igbo ceremonial shirt with signature lion-head motif',
  },
  {
    id: 8,
    name: 'Ankara Gown',
    country: 'Nigeria',
    price: 80,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Bold Ankara print flared gown for every occasion',
  },
  {
    id: 9,
    name: 'Fugu Smock',
    country: 'Ghana',
    price: 60,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Handwoven Northern Ghanaian batakari smock',
  },
  {
    id: 10,
    name: 'Habesha Kemis',
    country: 'Ethiopia',
    price: 110,
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Elegant white Ethiopian dress with woven tibeb border',
  },
  {
    id: 11,
    name: 'Shweshwe Dress',
    country: 'South Africa',
    price: 75,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    category: 'Women',
    description: 'Indigo-dyed Shweshwe print dress with geometric detailing',
  },
  {
    id: 12,
    name: 'Djellaba Robe',
    country: 'Morocco',
    price: 90,
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=500&fit=crop',
    category: 'Men',
    description: 'Hooded Moroccan djellaba in soft woven wool',
  },
];

export const countries = [
  'All',
  'Nigeria',
  'Ghana',
  'Senegal',
  'Kenya',
  'Ethiopia',
  'Morocco',
  'South Africa',
];

export const categories = ['All', 'Men', 'Women'];

// Price brackets for the price filter. Each has a `test` predicate so the
// filtering logic stays trivial in App.tsx.
export const priceRanges: { label: string; test: (price: number) => boolean }[] = [
  { label: 'All Prices', test: () => true },
  { label: 'Under $50', test: (p) => p < 50 },
  { label: '$50 – $100', test: (p) => p >= 50 && p <= 100 },
  { label: 'Over $100', test: (p) => p > 100 },
];
