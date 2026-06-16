'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Star, Calendar, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { ROOMS } from '@/utils/types';
import { images } from '@/utils/images';
import { RoomCard } from '@/components/cards/RoomCard';
import { ResortLogo } from '@/components/brand/ResortLogo';

export function WelcomeScreen() {
  const t = useTranslations('welcome');
  const tc = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const { state, updateState } = useJourney();
  const [selectedRoomId, setSelectedRoomId] = useState(state.selectedRoom?.id ?? '');
  const [duration, setDuration] = useState(state.stayDuration || 5);
  const [guestName, setGuestName] = useState(state.guestName || '');
  const [checkIn, setCheckIn] = useState(state.checkInDate || '2025-08-15');
  const selectedRoom = ROOMS.find((r) => r.id === selectedRoomId);

  const handleBook = () => {
    if (!selectedRoomId || !guestName.trim()) return;
    updateState({ selectedRoom: selectedRoom ?? null, stayDuration: duration, guestName: guestName.trim(), checkInDate: checkIn });
    router.push(`/${locale}/flight`);
  };

  return (
    <div className="fixed inset-0 overflow-y-auto">
      <div className="absolute inset-0">
        <img src={images.backgrounds.welcome} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.5) 0%, rgba(6,15,30,0.75) 100%)' }} />
      </div>
      <div className="relative z-10 min-h-full flex flex-col">
        <div className="flex items-center justify-between px-6 pt-20 pb-4">
          <ResortLogo />
          <div className="flex gap-1" style={{ color: '#C9A84C' }}>{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#C9A84C" />)}</div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[11px] tracking-[4px] mb-3" style={{ color: '#C9A84C' }}>{t('tagline')}</p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('title')}</h1>
            <p className="text-base max-w-md mx-auto mb-8" style={{ color: 'rgba(245,240,232,0.7)' }}>{t('subtitle')}</p>
            <ChevronDown size={24} className="mx-auto animate-bounce" style={{ color: 'rgba(245,240,232,0.5)' }} />
          </motion.div>
        </div>
        <div className="px-4 pb-8">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto rounded-3xl p-6 md:p-8" style={{ background: 'rgba(6,15,30,0.75)', backdropFilter: 'blur(24px)', border: '1px solid rgba(201,168,76,0.25)' }}>
            <h2 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('reserve')}</h2>
            <div className="mb-5">
              <label className="text-[11px] tracking-widest block mb-2" style={{ color: 'rgba(245,240,232,0.6)' }}>{t('guestName')}</label>
              <input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder={t('guestPlaceholder')} className="w-full px-4 py-3 rounded-xl outline-none" style={{ background: 'rgba(245,240,232,0.07)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8' }} />
            </div>
            <div className="mb-5">
              <label className="text-[11px] tracking-widest block mb-2" style={{ color: 'rgba(245,240,232,0.6)' }}>{t('selectSuite')}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {ROOMS.map((room) => (
                  <RoomCard key={room.id} room={room} selected={selectedRoomId === room.id} onSelect={() => setSelectedRoomId(room.id)} freeLabel={tc('included')} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-[11px] tracking-widest flex items-center gap-1 mb-2" style={{ color: 'rgba(245,240,232,0.6)' }}><Calendar size={12} />{t('checkIn')}</label>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full px-4 py-3 rounded-xl outline-none" style={{ background: 'rgba(245,240,232,0.07)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', colorScheme: 'dark' }} />
              </div>
              <div>
                <label className="text-[11px] tracking-widest flex items-center gap-1 mb-2" style={{ color: 'rgba(245,240,232,0.6)' }}><Users size={12} />{t('duration')}</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'rgba(245,240,232,0.07)', border: '1px solid rgba(201,168,76,0.2)' }}>
                  <button onClick={() => setDuration((d) => Math.max(1, d - 1))} className="w-8 h-8 rounded-full" style={{ background: 'rgba(201,168,76,0.2)', color: '#C9A84C' }}>−</button>
                  <span className="flex-1 text-center" style={{ color: '#F5F0E8' }}>{duration} {duration === 1 ? t('night') : t('nights')}</span>
                  <button onClick={() => setDuration((d) => Math.min(30, d + 1))} className="w-8 h-8 rounded-full" style={{ background: 'rgba(201,168,76,0.2)', color: '#C9A84C' }}>+</button>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
              <p className="text-sm" style={{ color: 'rgba(245,240,232,0.5)' }}>{selectedRoom ? `${duration} ${t('nights')} · ${selectedRoom.name} · ${t('included')}` : t('included')}</p>
              <motion.button onClick={handleBook} disabled={!selectedRoomId || !guestName.trim()} whileHover={selectedRoomId && guestName.trim() ? { scale: 1.04 } : {}} className="px-10 py-4 rounded-full font-semibold text-sm tracking-widest" style={{ background: selectedRoomId && guestName.trim() ? 'linear-gradient(135deg, #C9A84C, #E8C878)' : 'rgba(245,240,232,0.1)', color: selectedRoomId && guestName.trim() ? '#060f1e' : 'rgba(245,240,232,0.3)' }}>
                {t('bookNow')} →
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
