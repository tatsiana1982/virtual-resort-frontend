'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { PurchasedItem, VIP_PRICE } from '@/utils/types';

const VIP_META: Record<string, { nameKey: string; emoji: string; category: string }> = {
  'vip-arrival': { nameKey: 'arrival', emoji: '🌟', category: 'VIP' },
  'exclusive-mocktail': { nameKey: 'mocktail', emoji: '🍹', category: 'VIP' },
  'room-gift': { nameKey: 'roomGift', emoji: '🎁', category: 'VIP' },
  'spa-premium': { nameKey: 'spaPremium', emoji: '👑', category: 'VIP' },
  'premium-dinner': { nameKey: 'premiumDinner', emoji: '🍽️', category: 'VIP' },
  'photo-album': { nameKey: 'photoAlbum', emoji: '📸', category: 'VIP' },
  'resort-tshirt': { nameKey: 'tshirt', emoji: '👕', category: 'VIP' },
};

export function useVipPurchase() {
  const t = useTranslations('vip');
  const { addPurchase } = useJourney();
  const [modalItem, setModalItem] = useState<PurchasedItem | null>(null);
  const [open, setOpen] = useState(false);

  const openVip = (vipId: string) => {
    const meta = VIP_META[vipId];
    if (!meta) return;
    setModalItem({
      id: vipId,
      name: t(meta.nameKey),
      price: VIP_PRICE,
      category: meta.category,
      emoji: meta.emoji,
      isVipSurprise: true,
    });
    setOpen(true);
  };

  const handleSuccess = () => {
    if (modalItem) addPurchase(modalItem);
    setOpen(false);
    setModalItem(null);
  };

  return { modalItem, open, setOpen, openVip, handleSuccess };
}
