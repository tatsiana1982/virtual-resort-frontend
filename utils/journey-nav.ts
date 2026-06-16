import { ScreenId } from '@/utils/types';

export const PREVIOUS_SCREEN: Partial<Record<ScreenId, ScreenId>> = {
  welcome: 'butler-selection',
  flight: 'welcome',
  arrival: 'flight',
  'resort-hub': 'arrival',
  room: 'resort-hub',
  restaurant: 'resort-hub',
  fitness: 'resort-hub',
  spa: 'resort-hub',
  pool: 'resort-hub',
  'room-service': 'resort-hub',
  checkout: 'resort-hub',
  goodbye: 'checkout',
};

export function getPreviousScreen(screen: ScreenId): ScreenId | null {
  return PREVIOUS_SCREEN[screen] ?? null;
}
