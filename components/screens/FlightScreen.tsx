'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';

export function FlightScreen() {
  const t = useTranslations('flight');
  const tc = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const { state } = useJourney();
  const [progress, setProgress] = useState(0);
  const [departed, setDeparted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDeparted(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!departed) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 0.4;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [departed]);

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col items-center justify-center" style={{ background: 'linear-gradient(180deg, #0a1628 0%, #1a3a5c 40%, #2d6a9f 70%, #4a9fd4 100%)' }}>
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative mx-auto mb-6" style={{ width: 'min(360px, 90vw)' }}>
        <div className="relative rounded-[50%] p-4" style={{ background: 'rgba(15,30,50,0.9)', border: '3px solid rgba(100,130,160,0.4)' }}>
          <div className="rounded-[50%] overflow-hidden h-52 relative" style={{ background: 'linear-gradient(180deg, #0a2a50 0%, #4fb8e8 70%, #7dd4f0 100%)' }}>
            <motion.div className="absolute text-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }}>✈️</motion.div>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md px-4 pt-20">
        <div className="rounded-2xl p-6" style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.2)' }}>
          <div className="text-center mb-5">
            <p className="text-[11px] tracking-widest mb-1" style={{ color: '#C9A84C' }}>FLYING TO PARADISE</p>
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('title')}</h2>
            <p className="text-sm mt-1" style={{ color: 'rgba(245,240,232,0.5)' }}>{t('destination')}: {state.selectedRoom?.name ?? 'Azure Pearl'}</p>
          </div>
          <div className="mb-5">
            <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(245,240,232,0.1)' }}>
              <motion.div className="absolute inset-y-0 left-0 rounded-full" style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C878)', width: `${progress}%` }} />
            </div>
            <p className="text-center text-xs mt-2" style={{ color: '#C9A84C' }}>{Math.round(progress)}%</p>
          </div>
          <p className="text-center text-xs mb-4" style={{ color: 'rgba(245,240,232,0.5)' }}>{tc('included')} · {tc('free')}</p>
          <motion.button onClick={() => router.push(`/${locale}/arrival`)} whileHover={{ scale: 1.03 }} className="w-full py-4 rounded-full font-semibold text-sm tracking-widest" style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e' }}>
            {t('continue')} →
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
