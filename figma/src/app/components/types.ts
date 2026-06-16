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
  pricePerNight: number;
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
}

export interface AppState {
  currentScreen: ScreenId;
  butlerGender: 'male' | 'female' | null;
  guestName: string;
  selectedRoom: RoomOption | null;
  stayDuration: number;
  checkInDate: string;
  userPhoto: string | null;
  purchasedItems: PurchasedItem[];
  flightProgress: number;
  currentRoomView: string | null;
}

export interface ScreenProps {
  state: AppState;
  onNavigate: (screen: ScreenId) => void;
  onUpdateState: (updates: Partial<AppState>) => void;
  onAddPurchase: (item: PurchasedItem) => void;
}

export const ROOMS: RoomOption[] = [
  {
    id: 'overwater-bungalow',
    name: 'Overwater Bungalow Suite',
    tagline: 'Sleep above the crystal lagoon',
    description: 'A glass-floor bungalow perched over turquoise waters. Wake to the sound of gentle waves and watch tropical fish beneath your feet. Features a private sun deck, plunge pool, and direct ocean access.',
    pricePerNight: 850,
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=500&fit=crop&auto=format',
    features: ['Glass floor panels', 'Private plunge pool', 'Direct ocean access', 'Sunset panorama'],
    size: '120 m²',
  },
  {
    id: 'royal-beach-villa',
    name: 'Royal Beach Villa',
    tagline: 'Your private stretch of paradise',
    description: 'An exclusive beachfront villa with 50 metres of private beach. Featuring a private infinity pool, outdoor shower, and a dedicated butler entrance. The ultimate in barefoot luxury.',
    pricePerNight: 1200,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop&auto=format',
    features: ['Private beach access', 'Infinity pool', 'Outdoor rain shower', 'Dedicated butler'],
    size: '280 m²',
  },
  {
    id: 'garden-sanctuary',
    name: 'Tropical Garden Sanctuary',
    tagline: 'Immersed in a living Eden',
    description: 'Nestled within lush tropical gardens, this villa offers serene privacy and a connection with nature. Handcrafted Balinese decor, open-air bathtub, and a private garden terrace.',
    pricePerNight: 520,
    image: 'https://images.unsplash.com/photo-1540541338537-41120d1fc163?w=800&h=500&fit=crop&auto=format',
    features: ['Open-air bathtub', 'Garden terrace', 'Artisan Balinese décor', 'Outdoor dining'],
    size: '160 m²',
  },
  {
    id: 'penthouse-haven',
    name: 'Penthouse Haven',
    tagline: 'The pinnacle of elevation and opulence',
    description: 'Commanding panoramic 360° views from the highest vantage point of the resort. Featuring floor-to-ceiling glass walls, a rooftop terrace with heated jacuzzi, private cinema, and premium spirits bar.',
    pricePerNight: 2400,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format',
    features: ['360° panoramic views', 'Rooftop jacuzzi', 'Private cinema', 'Curated spirits bar'],
    size: '420 m²',
  },
  {
    id: 'lagoon-treehouse',
    name: 'Lagoon Treehouse Retreat',
    tagline: 'Canopy-level serenity above the waters',
    description: 'Elevated among ancient palms over a shimmering lagoon, this architectural marvel offers unparalleled privacy. A spiral staircase leads to a sky-deck with panoramic views and a suspended hammock terrace.',
    pricePerNight: 980,
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800&h=500&fit=crop&auto=format',
    features: ['Sky-deck terrace', 'Suspended hammock', 'Lagoon kayak access', 'Stargazing telescope'],
    size: '200 m²',
  },
];
