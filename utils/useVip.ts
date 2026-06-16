'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { PurchasedItem } from '@/utils/types';
import { VIP_ITEMS } from '@/utils/vip-items';

type VipNameKey = 'arrival' | 'mocktail' | 'roomGift' | 'spaPremium' | 'premiumDinner' | 'photoAlbum' | 'tshirt';

const VIP_NAME_KEYS: Record<string, VipNameKey> = {
  'vip-arrival': 'arrival',
  'exclusive-mocktail': 'mocktail',
  'room-gift': 'roomGift',
  'spa-premium': 'spaPremium',
  'premium-dinner': 'premiumDinner',
  'photo-album': 'photoAlbum',
  'resort-tshirt': 'tshirt',
};

export function useVip() {
  const t = useTranslations('vip');
  const { addPurchase } = useJourney();
  const [modalItem, setModalItem] = useState<PurchasedItem | null>(null);
  const [open, setOpen] = useState(false);

  const openVip = (id: string) => {
    const base = VIP_ITEMS.find((v) => v.id === id);
    const nameKey = VIP_NAME_KEYS[id];
    if (!base || !nameKey) return;
    setModalItem({ id: base.id, name: t(nameKey), price: base.price, category: base.category, emoji: base.emoji, isVipSurprise: true });
    setOpen(true);
  };

  const onVipSuccess = () => {
    if (modalItem) addPurchase(modalItem);
    setOpen(false);
    setModalItem(null);
  };

  return { modalItem, open, openVip, onVipSuccess, closeVip: () => setOpen(false) };
}
