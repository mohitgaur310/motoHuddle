import leh from '../assets/places/leh.jpg';
import manali from '../assets/places/manali.jpg';
import goa from '../assets/places/goa.jpg';
import jaipur from '../assets/places/jaipur.jpg';

export type PlaceCategory = 'routes' | 'popular' | 'mountain' | 'beach' | 'temples' | 'historical';

/** `count` is how many places the app lists in the category, not how many are previewed here. */
export const PLACE_CATEGORIES: { id: PlaceCategory; label: string; count: number }[] = [
  { id: 'routes', label: 'Routes', count: 3 },
  { id: 'popular', label: 'Popular locations', count: 11 },
  { id: 'mountain', label: 'Mountain', count: 12 },
  { id: 'beach', label: 'Beach', count: 7 },
  { id: 'temples', label: 'Temples', count: 8 },
  { id: 'historical', label: 'Historical places', count: 8 },
];

export interface MobilePlace {
  id: string;
  name: string;
  subtitle: string;
  details: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rating?: string;
  recommended?: string;
  categories: PlaceCategory[];
  image: string;
  mapsQuery: string;
  /** Photos are CC BY-SA, so the credit has to stay visible to users. */
  credit: { author: string; license: string; url: string };
}

export const MOBILE_PLACES: MobilePlace[] = [
  {
    id: 'leh',
    name: 'Leh',
    subtitle: 'City in Ladakh, Indian-administered Kashmir',
    details: 'High-altitude riding at around 3,500 m. Allow time to acclimatise before heading for the passes.',
    difficulty: 'Hard',
    rating: '4.9',
    recommended: '5–7 days',
    categories: ['popular', 'mountain'],
    image: leh,
    mapsQuery: 'Leh, Ladakh',
    credit: {
      author: 'Anirvan Shukla',
      license: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Leh_City_seen_from_Shanti_Stupa.JPG',
    },
  },
  {
    id: 'manali',
    name: 'Manali',
    subtitle: 'Town in India',
    details: 'A Himalayan base in the Beas valley, and the usual starting point for the Manali–Leh highway.',
    difficulty: 'Medium',
    rating: '4.7',
    recommended: '3–5 days',
    categories: ['popular', 'mountain'],
    image: manali,
    mapsQuery: 'Manali, Himachal Pradesh',
    credit: {
      author: 'Neerajsinghazm',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Manali_City.jpg',
    },
  },
  {
    id: 'goa',
    name: 'Goa',
    subtitle: 'State in Southwest India',
    details: 'Easy coastal riding between beaches, palm groves and old Portuguese towns.',
    difficulty: 'Easy',
    rating: '4.6',
    recommended: '3–4 days',
    categories: ['popular', 'beach'],
    image: goa,
    mapsQuery: 'Goa, India',
    credit: {
      author: 'Sam 8393',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:BeachFun.jpg',
    },
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    subtitle: 'Capital of Rajasthan, India',
    details: 'The Pink City, home to the Hawa Mahal, the City Palace and Amber Fort just outside town.',
    difficulty: 'Easy',
    categories: ['popular', 'historical'],
    image: jaipur,
    mapsQuery: 'Jaipur, Rajasthan',
    credit: {
      author: 'Chainwit.',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg',
    },
  },
];
