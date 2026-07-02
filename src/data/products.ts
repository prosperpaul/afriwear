import type { Product } from '../types/product';

// Sample catalogue for the MVP showcase.
// In Phase 2 this is replaced by data fetched from the AfriWear API,
// so the rest of the app only ever imports from here.
//
// IMAGES: each `image` points to a local file in `public/products/`.
// Drop a real photo with the matching filename into that folder and it shows
// up automatically. Until a file exists, the UI falls back to a branded
// "photo coming soon" tile (see utils/placeholder.ts). See public/products/README.md.
export const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Dashiki Shirt',
    country: 'Nigeria',
    price: 45,
    image: '/products/dashiki-shirt.jpg',
    category: 'Men',
    description: 'Vibrant traditional Nigerian dashiki with intricate embroidery.',
  },
  {
    id: 2,
    name: 'Kente Cloth Dress',
    country: 'Ghana',
    price: 120,
    image: '/products/kente-dress.jpg',
    category: 'Women',
    description: 'Authentic handwoven Kente cloth in traditional Ashanti patterns.',
  },
  {
    id: 3,
    name: 'Boubou Robe',
    country: 'Senegal',
    price: 85,
    image: '/products/boubou-robe.jpg',
    category: 'Men',
    description: 'Elegant flowing Senegalese boubou with gold thread embroidery.',
  },
  {
    id: 4,
    name: 'Kitenge Dress',
    country: 'Kenya',
    price: 65,
    image: '/products/kitenge-dress.jpg',
    category: 'Women',
    description: 'Colorful East African Kitenge print dress with a modern cut.',
  },
  {
    id: 5,
    name: 'Agbada Set',
    country: 'Nigeria',
    price: 150,
    image: '/products/agbada-set.jpg',
    category: 'Men',
    description: 'Complete three-piece Agbada with matching trousers and cap.',
  },
  {
    id: 6,
    name: 'Kaftan Dress',
    country: 'Morocco',
    price: 95,
    image: '/products/kaftan-dress.jpg',
    category: 'Women',
    description: 'Luxurious North African kaftan with delicate beaded detailing.',
  },
  {
    id: 7,
    name: 'Isiagu Shirt',
    country: 'Nigeria',
    price: 70,
    image: '/products/isiagu-shirt.jpg',
    category: 'Men',
    description: 'Igbo ceremonial shirt with the signature lion-head motif.',
  },
  {
    id: 8,
    name: 'Ankara Gown',
    country: 'Nigeria',
    price: 80,
    image: '/products/ankara-gown.jpg',
    category: 'Women',
    description: 'Bold Ankara print flared gown, tailored for any occasion.',
  },
  {
    id: 9,
    name: 'Fugu Smock',
    country: 'Ghana',
    price: 60,
    image: '/products/fugu-smock.jpg',
    category: 'Men',
    description: 'Handwoven Northern Ghanaian batakari (fugu) smock.',
  },
  {
    id: 10,
    name: 'Habesha Kemis',
    country: 'Ethiopia',
    price: 110,
    image: '/products/habesha-kemis.jpg',
    category: 'Women',
    description: 'Elegant white Ethiopian dress with a woven tibeb border.',
  },
  {
    id: 11,
    name: 'Shweshwe Dress',
    country: 'South Africa',
    price: 75,
    image: '/products/shweshwe-dress.jpg',
    category: 'Women',
    description: 'Indigo-dyed Shweshwe print dress with geometric detailing.',
  },
  {
    id: 12,
    name: 'Djellaba Robe',
    country: 'Morocco',
    price: 90,
    image: '/products/djellaba-robe.jpg',
    category: 'Men',
    description: 'Hooded Moroccan djellaba in soft, warm woven wool.',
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
