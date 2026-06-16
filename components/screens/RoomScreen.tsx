'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { VIPUpgradeModal } from '@/components/modals/VIPUpgradeModal';
import { useVip } from '@/utils/useVip';

const VIEWS = [
  { id: 'ocean', label: 'Ocean View', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&h=800&fit=crop&auto=format' },
  { id: 'sunset', label: 'Sunset Terrace', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&h=800&fit=crop&auto=format' },
  { id: 'garden', label: 'Garden View', image: 'https://images.unsplash.com/photo-1540541338537-41120d1fc163?w=1200&h=800&fit=crop&auto=format' },
];

const VIP_LABELS: Record<string, 'mocktail' | 'roomGift'> = {
  'exclusive-mocktail': 'mocktail',
  'room-gift': 'roomGift',
};

const EXTRAS = [
  { id: 'mocktail', vipId: 'exclusive-mocktail', emoji: '🍹' },
  { id: 'gift', vipId: 'room-gift', emoji: '🎁' },
];

export function RoomScreen() {
  const t = useTranslations('room');
  const tv = useTranslations('vip');
  const tc = useTranslations('common');
  const { state } = useJourney();
  const { modalItem, open, openVip, onVipSuccess, closeVip } = useVip();
  const [view, setView] = useState(VIEWS[0]);

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ background: '#060f1e' }}>
      <div className="min-h-full px-4 pt-20 pb-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{state.selectedRoom?.name ?? t('title')}</h1>
          <p className="text-sm mb-4" style={{ color: '#0e8a94' }}>{tc('included')}</p>
          <img src={view.image} alt={view.label} className="w-full h-56 object-cover rounded-2xl mb-4" />
          <div className="flex gap-2 mb-6 flex-wrap">
            {VIEWS.map((v) => (
              <button key={v.id} onClick={() => setView(v)} className="px-4 py-2 rounded-full text-xs" style={{ background: view.id === v.id ? 'rgba(201,168,76,0.2)' : 'rgba(245,240,232,0.06)', color: view.id === v.id ? '#C9A84C' : 'rgba(245,240,232,0.6)' }}>
                {v.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] tracking-widest mb-3" style={{ color: 'rgba(245,240,232,0.5)' }}>{t('extras')}</p>
          {EXTRAS.map((ex) => (
            <motion.button key={ex.id} onClick={() => openVip(ex.vipId)} whileHover={{ scale: 1.01 }} className="w-full p-4 rounded-xl mb-3 flex items-center gap-3 text-left" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(201,168,76,0.2)' }}>
              <span className="text-2xl">{ex.emoji}</span>
              <div className="flex-1">
                <p className="text-sm" style={{ color: '#F5F0E8' }}>{tv(VIP_LABELS[ex.vipId])}</p>
                <p className="text-xs" style={{ color: '#C9A84C' }}>{tv('price')}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <VIPUpgradeModal open={open} item={modalItem} sessionId={state.sessionId} onClose={closeVip} onSuccess={onVipSuccess} />
    </div>
  );
}
