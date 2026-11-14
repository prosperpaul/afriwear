// The five regions of Africa (UN geoscheme) and which countries belong to each.
// Used by the home page region cards and the shop's region filter.

export interface Region {
  slug: string;
  name: string;
  tag: string; // short label shown on the region card
  blurb: string;
  styles: string[]; // example garments from the catalogue
  image: string;
  countries: string[];
}

export const regions: Region[] = [
  {
    slug: 'west',
    name: 'West Africa',
    tag: 'Royal weaving',
    blurb: 'Kente, Agbada, Aso Oke and flowing Grand Boubou robes from master weavers and tailors.',
    styles: ['Kente', 'Agbada', 'Grand Boubou'],
    image: '/images/home/region-west.jpg',
    countries: [
      'Benin', 'Burkina Faso', 'Cabo Verde', "Côte d'Ivoire", 'Gambia', 'Ghana', 'Guinea',
      'Guinea-Bissau', 'Liberia', 'Mali', 'Mauritania', 'Niger', 'Nigeria', 'Senegal',
      'Sierra Leone', 'Togo',
    ],
  },
  {
    slug: 'east',
    name: 'East Africa',
    tag: 'Highland cotton & kitenge',
    blurb: 'Hand-woven Habesha Kemis, bright Kitenge prints and Swahili coast wraps.',
    styles: ['Habesha Kemis', 'Kitenge'],
    image: '/images/home/region-east.jpg',
    countries: [
      'Burundi', 'Comoros', 'Djibouti', 'Eritrea', 'Ethiopia', 'Kenya', 'Madagascar', 'Malawi',
      'Mauritius', 'Mozambique', 'Rwanda', 'Seychelles', 'Somalia', 'South Sudan', 'Tanzania',
      'Uganda', 'Zambia', 'Zimbabwe',
    ],
  },
  {
    slug: 'north',
    name: 'North Africa',
    tag: 'Velvet & gold thread',
    blurb: 'Moroccan Kaftans, embroidered Algerian Karakou and hooded Djellaba robes.',
    styles: ['Kaftan', 'Karakou', 'Djellaba'],
    image: '/images/home/region-north.jpg',
    countries: ['Algeria', 'Egypt', 'Libya', 'Morocco', 'Sudan', 'Tunisia'],
  },
  {
    slug: 'central',
    name: 'Central Africa',
    tag: 'Geometric raffia',
    blurb: 'Kuba raffia cloth, Congolese Liputa wrappers and ceremonial Boubou.',
    styles: ['Kuba Cloth', 'Liputa'],
    image: '/images/home/region-central.jpg',
    countries: [
      'Angola', 'Cameroon', 'Central African Republic', 'Chad', 'Republic of the Congo',
      'DR Congo', 'Equatorial Guinea', 'Gabon', 'São Tomé and Príncipe',
    ],
  },
  {
    slug: 'southern',
    name: 'Southern Africa',
    tag: 'Indigo prints & beadwork',
    blurb: 'Shweshwe dresses, Xhosa Umbhaco skirts and the iconic Basotho blanket.',
    styles: ['Shweshwe', 'Umbhaco', 'Basotho Blanket'],
    image: '/images/home/region-southern.jpg',
    countries: ['Botswana', 'Eswatini', 'Lesotho', 'Namibia', 'South Africa'],
  },
];

export function regionForCountry(country: string): Region | undefined {
  return regions.find((r) => r.countries.includes(country));
}
