// Cultural background for specific garments, keyed by garment name.
// Shown in "The Story of This Garment" on product pages. Products without an
// entry get a section built from their country and region instead.

export interface GarmentStory {
  title: string;
  intro: string;
  origin: string[]; // paragraphs
  occasions: string[];
}

const kente: GarmentStory = {
  title: 'Kente: The Cloth of Kings',
  intro: 'Woven strip by strip and stitched into one cloth, Kente is among the most recognised textiles in Africa.',
  origin: [
    'Kente is woven on narrow horizontal looms by Asante weavers in Ghana and Ewe weavers in Ghana and Togo. Towns such as Bonwire in Ghana’s Ashanti Region have been weaving centres for generations, with the skill passed down through families.',
    'Each pattern has a name, and many carry proverbs or commemorate people and events. Colours carry meaning too: gold for wealth and status, green for growth and renewal, blue for peace and harmony.',
  ],
  occasions: ['Weddings and engagements', 'Graduations and naming ceremonies', 'Festivals and durbars', 'Independence and heritage celebrations'],
};

export const garmentStories: Record<string, GarmentStory> = {
  'Kente Cloth': kente,
  Agbada: {
    title: 'Agbada: Robes of Celebration',
    intro: 'The Agbada is the flowing, wide-sleeved robe that defines a Yoruba man’s finest outfit.',
    origin: [
      'Worn across Nigeria and much of West Africa, the Agbada is a four-piece ensemble: the voluminous outer robe, a long-sleeved inner shirt (buba), trousers (sokoto) and a cap (fila). Related robes are known as babban riga among the Hausa.',
      'Its broad drape is often finished with hand embroidery around the neck and chest, and fabrics range from damask and brocade to hand-woven aso oke.',
    ],
    occasions: ['Weddings', 'Chieftaincy and title ceremonies', 'Eid and religious holidays', 'Owambe parties and family celebrations'],
  },
  'Habesha Kemis': {
    title: 'Habesha Kemis and the Art of Tibeb',
    intro: 'A long white cotton dress, framed by bands of colourful hand-woven pattern.',
    origin: [
      'The Habesha Kemis is the traditional dress of Ethiopian and Eritrean women. It is made from hand-woven cotton called shemma and finished with tibeb: woven borders of bright geometric patterns along the hem, cuffs and neckline.',
      'It is usually worn with a netela, a light cotton shawl, and each region and weaver brings its own style of tibeb.',
    ],
    occasions: ['Weddings', 'Timkat, Meskel and other holidays', 'Church services', 'Family celebrations'],
  },
  'Grand Boubou': {
    title: 'Grand Boubou: West Africa’s Flowing Robe',
    intro: 'Wide, floor-length and endlessly elegant, the Grand Boubou is worn across West Africa.',
    origin: [
      'The Grand Boubou is a flowing robe worn by men and women from Senegal and Mali to Guinea and beyond, usually over matching trousers or a wrapper. Its wide cut lets the fabric fall in dramatic folds.',
      'Celebratory boubous are often made from bazin riche, a cotton damask that is dyed and then beaten until it gains a stiff, glossy finish, and many are finished with hand embroidery at the neck.',
    ],
    occasions: ['Friday prayers', 'Tabaski (Eid al-Adha) and Korité', 'Weddings and baptisms', 'Formal and state occasions'],
  },
};

export function storyFor(garmentName: string): GarmentStory | undefined {
  return garmentStories[garmentName];
}
