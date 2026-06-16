'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { submitCheckout } from '@/utils/api';

export function CheckoutScreen() {
  const t = useTranslations('checkout');
  const locale = useLocale();
  const router = useRouter();
  const { state } = useJourney();
  const [loading, setLoading] = useState(false);

  const vipItems = state.purchasedItems.filter((i) => i.isVipSurprise);

  const handleContinue = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await submitCheckout({
        sessionId: state.sessionId,
        guestName: state.guestName,
        roomId: state.selectedRoom?.id,
        roomName: state.selectedRoom?.name,
        stayDuration: state.stayDuration,
        checkInDate: state.checkInDate,
        purchasedItems: state.purchasedItems,
        generatedImages: state.generatedImages,
      });
    } catch {
      /* continue to goodbye even if checkout API fails or times out */
    } finally {
      router.push(`/${locale}/goodbye`);
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ background: 'linear-gradient(180deg, #060f1e 0%, #0a1628 100%)' }}>
      <div className="min-h-full px-4 pt-20 pb-24 max-w-xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('title')}</h1>
          <p className="text-sm" style={{ color: 'rgba(245,240,232,0.5)' }}>{t('subtitle')}</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl mb-4" style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden" style={{ background: 'rgba(201,168,76,0.2)', border: '2px solid rgba(201,168,76,0.4)' }}>
              {state.userPhoto ? <img src={state.userPhoto} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xl">👤</div>}
            </div>
            <div>
              <p className="text-lg font-semibold" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{state.guestName || 'Valued Guest'}</p>
              <p className="text-xs" style={{ color: '#C9A84C' }}>★ VIP Guest</p>
            </div>
          </div>
        </motion.div>

        {state.selectedRoom && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-5 rounded-2xl mb-4" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.08)' }}>
            <p className="text-[10px] tracking-widest mb-3" style={{ color: 'rgba(245,240,232,0.45)' }}>ACCOMMODATION</p>
            <div className="flex items-center gap-4">
              <img src={state.selectedRoom.image} alt="" className="w-20 h-16 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold" style={{ color: '#F5F0E8' }}>{state.selectedRoom.name}</p>
                <p className="text-xs" style={{ color: '#0e8a94' }}>{state.stayDuration} nights · {t('freeStay')}</p>
              </div>
            </div>
          </motion.div>
        )}

        {vipItems.length > 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-5 rounded-2xl mb-4" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.08)' }}>
            <p className="text-[10px] tracking-widest mb-3" style={{ color: 'rgba(245,240,232,0.45)' }}>{t('vipItems').toUpperCase()}</p>
            {vipItems.map((item) => (
              <div key={item.id} className="flex justify-between py-2" style={{ borderBottom: '1px solid rgba(245,240,232,0.05)' }}>
                <span className="text-sm" style={{ color: 'rgba(245,240,232,0.7)' }}>{item.emoji} {item.name}</span>
                <span className="text-sm font-semibold" style={{ color: '#0e8a94' }}>{t('paid')}</span>
              </div>
            ))}
            <p className="text-xs mt-3" style={{ color: 'rgba(245,240,232,0.45)' }}>{t('alreadyPaid')}</p>
            <div className="flex justify-between pt-3 mt-2" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
              <span style={{ color: '#F5F0E8' }}>{t('total')}</span>
              <span className="text-xl font-bold" style={{ color: '#C9A84C' }}>$0.00</span>
            </div>
          </motion.div>
        ) : (
          <p className="text-center text-sm mb-4 py-6 rounded-2xl" style={{ color: 'rgba(245,240,232,0.5)', background: 'rgba(245,240,232,0.04)' }}>{t('noVip')}</p>
        )}

        <motion.button
          type="button"
          onClick={handleContinue}
          disabled={loading}
          whileTap={loading ? undefined : { scale: 0.97 }}
          whileHover={loading ? undefined : { scale: 1.02 }}
          className="w-full py-4 rounded-full font-semibold text-sm tracking-widest flex items-center justify-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
            color: '#060f1e',
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {loading ? t('continuing') : `${t('continue')} →`}
        </motion.button>
      </div>
    </div>
  );
}
