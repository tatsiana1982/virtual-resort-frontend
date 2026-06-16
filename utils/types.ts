export type ScreenId =
  | 'butler-selection'
  | 'welcome'
  | 'flight'
  | 'arrival'
  | 'resort-hub'
  | 'room'
  | 'restaurant'
  | 'fitness'
  | 'spa'
  | 'pool'
  | 'room-service'
  | 'checkout'
  | 'goodbye';

export interface RoomOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  size: string;
}

export interface PurchasedItem {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  isVipSurprise: boolean;
}

export interface GeneratedImage {
  id: string;
  scene: string;
  url: string;
  format: 'jpg' | 'png';
}

export interface AppState {
  butlerGender: 'male' | 'female' | null;
  guestName: string;
  selectedRoom: RoomOption | null;
  stayDuration: number;
  checkInDate: string;
  userPhoto: string | null;
  purchasedItems: PurchasedItem[];
  generatedImages: GeneratedImage[];
  sessionId: string;
}

export const VIP_PRICE = 1;

export const BUTLER_FREE_SCREENS: ScreenId[] = ['butler-selection', 'room', 'flight'];

import { images } from './images';

export const ROOMS: RoomOption[] = [
  {
    id: 'overwater-bungalow',
    name: 'Overwater Bungalow Suite',
    tagline: 'Sleep above the crystal lagoon',
    description: 'A glass-floor bungalow perched over turquoise waters.',
    image: images.rooms.overwater,
    features: ['Glass floor panels', 'Private plunge pool', 'Direct ocean access', 'Sunset panorama'],
    size: '120 m²',
  },
  {
    id: 'royal-beach-villa',
    name: 'Royal Beach Villa',
    tagline: 'Your private stretch of paradise',
    description: 'An exclusive beachfront villa with 50 metres of private beach.',
    image: images.rooms.beachVilla,
    features: ['Private beach access', 'Infinity pool', 'Outdoor rain shower', 'Dedicated butler'],
    size: '280 m²',
  },
  {
    id: 'garden-sanctuary',
    name: 'Tropical Garden Sanctuary',
    tagline: 'Immersed in a living Eden',
    description: 'Nestled within lush tropical gardens with serene privacy.',
    image: images.rooms.garden,
    features: ['Open-air bathtub', 'Garden terrace', 'Artisan Balinese décor', 'Outdoor dining'],
    size: '160 m²',
  },
  {
    id: 'penthouse-haven',
    name: 'Penthouse Haven',
    tagline: 'The pinnacle of elevation and opulence',
    description: 'Commanding panoramic 360° views from the highest vantage point.',
    image: images.rooms.penthouse,
    features: ['360° panoramic views', 'Rooftop jacuzzi', 'Private cinema', 'Curated spirits bar'],
    size: '420 m²',
  },
  {
    id: 'lagoon-treehouse',
    name: 'Lagoon Treehouse Retreat',
    tagline: 'Canopy-level serenity above the waters',
    description: 'Elevated among ancient palms over a shimmering lagoon.',
    image: images.rooms.treehouse,
    features: ['Sky-deck terrace', 'Suspended hammock', 'Lagoon kayak access', 'Stargazing telescope'],
    size: '200 m²',
  },
];
