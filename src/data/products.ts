import type { Product } from '../types/product';

// Sample catalogue for the MVP showcase.
// In Phase 2 this is replaced by data fetched from the AfriWear API,
// so the rest of the app only ever imports from here.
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
];

export const countries = ['All', 'Nigeria', 'Ghana', 'Senegal', 'Kenya', 'Morocco', 'South Africa'];
export const categories = ['All', 'Men', 'Women'];
