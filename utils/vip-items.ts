import { PurchasedItem, VIP_PRICE } from './types';

export const VIP_ITEMS: (Omit<PurchasedItem, 'name'> & { nameKey: string })[] = [
  { id: 'vip-arrival', nameKey: 'vip.arrival', price: VIP_PRICE, category: 'VIP', emoji: '🌟', isVipSurprise: true },
  { id: 'exclusive-mocktail', nameKey: 'vip.mocktail', price: VIP_PRICE, category: 'VIP', emoji: '🍹', isVipSurprise: true },
  { id: 'room-gift', nameKey: 'vip.roomGift', price: VIP_PRICE, category: 'VIP', emoji: '🎁', isVipSurprise: true },
  { id: 'spa-premium', nameKey: 'vip.spaPremium', price: VIP_PRICE, category: 'VIP', emoji: '👑', isVipSurprise: true },
  { id: 'premium-dinner', nameKey: 'vip.premiumDinner', price: VIP_PRICE, category: 'VIP', emoji: '🍽️', isVipSurprise: true },
  { id: 'photo-album', nameKey: 'vip.photoAlbum', price: VIP_PRICE, category: 'VIP', emoji: '📸', isVipSurprise: true },
  { id: 'resort-tshirt', nameKey: 'vip.tshirt', price: VIP_PRICE, category: 'VIP', emoji: '👕', isVipSurprise: true },
];

export function createVipItem(id: string, name: string): PurchasedItem | null {
  const item = VIP_ITEMS.find((v) => v.id === id);
  if (!item) return null;
  return { ...item, name };
}
