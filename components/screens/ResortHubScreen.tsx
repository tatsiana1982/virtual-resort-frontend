'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { ScreenId } from '@/utils/types';

const NAV: { id: ScreenId; labelKey: string; emoji: string; image: string }[] = [
  { id: 'room', labelKey: 'room', emoji: '🛏️', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
  { id: 'restaurant', labelKey: 'restaurant', emoji: '🍽️', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop&auto=format' },
  { id: 'fitness', labelKey: 'fitness', emoji: '💪', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop&auto=format' },
  { id: 'spa', labelKey: 'spa', emoji: '🧖', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=250&fit=crop&auto=format' },
  { id: 'pool', labelKey: 'pool', emoji: '🏊', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop&auto=format' },
  { id: 'room-service', labelKey: 'roomService', emoji: '🛎️', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=250&fit=crop&auto=format' },
  { id: 'checkout', labelKey: 'checkout', emoji: '💎', image: 'https://images.unsplash.com/photo-1499336315816-097655dcfbda?w=400&h=250&fit=crop&auto=format' },
];

const LABELS: Record<string, string> = {
  room: 'My Suite', restaurant: 'Restaurant', fitness: 'Fitness', spa: 'Spa & Wellness',
  pool: 'Infinity Pool', roomService: 'Room Service', checkout: 'Checkout',
};

export function ResortHubScreen() {
  const t = useTranslations('hub');
  const locale = useLocale();
  const router = useRouter();
  const { state } = useJourney();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? t('greetingMorning') : hour < 18 ? t('greetingAfternoon') : t('greetingEvening');
  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';

  return (
    <div className="fixed inset-0 overflow-y-auto">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&h=1080&fit=crop&auto=format&q=85" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(6,15,30,0.55) 0%, rgba(6,15,30,0.97) 100%)' }} />
      </div>
      <div className="relative z-10 min-h-full flex flex-col px-4 pt-20 pb-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <p className="text-[11px] tracking-widest mb-2" style={{ color: '#C9A84C' }}>AZURE PEARL RESORT & SPA</p>
          <h1 className="text-3xl md:text-5xl font-semibold" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>
            {greeting}, {state.guestName || t('valuedGuest')}
          </h1>
          <p className="text-sm mt-2" style={{ color: 'rgba(245,240,232,0.6)' }}>
            {state.selectedRoom?.name} · {state.stayDuration} nights · {butlerName} {t('atYourService')}
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto w-full">
          {NAV.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => router.push(`/${locale}/${item.id}`)}
              className="relative rounded-2xl overflow-hidden text-left h-36"
            >
              <img src={item.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,15,30,0.9) 0%, transparent 60%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-xl">{item.emoji}</span>
                <p className="text-base font-semibold mt-1" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{LABELS[item.labelKey]}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
