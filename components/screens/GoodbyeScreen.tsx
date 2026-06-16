'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Shirt } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { PhotoUploadComponent } from '@/components/media/PhotoUploadComponent';
import { AIImagePreview } from '@/components/media/AIImagePreview';
import { VIPUpgradeModal } from '@/components/modals/VIPUpgradeModal';
import { useVip } from '@/utils/useVip';
import { generateResortTshirtPhoto } from '@/utils/api';
import { dataUrlToFile } from '@/utils/dataUrlToFile';
import { resizeImage } from '@/utils/resizeImage';
import { downloadLetterPdf } from '@/utils/generateLetterPdf';

export function GoodbyeScreen() {
  const t = useTranslations('goodbye');
  const tv = useTranslations('vip');
  const locale = useLocale();
  const router = useRouter();
  const { state, updateState, resetJourney, addPurchase, addGeneratedImage } = useJourney();
  const { modalItem, open, openVip, closeVip } = useVip();
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [letterLoading, setLetterLoading] = useState(false);
  const [tshirtUrl, setTshirtUrl] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';
  const today = new Date().toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  useEffect(() => {
    if (!state.userPhoto || photoFile) return;
    let cancelled = false;
    dataUrlToFile(state.userPhoto).then((file) => {
      if (!cancelled) setPhotoFile(file);
    });
    return () => { cancelled = true; };
  }, [state.userPhoto, photoFile]);

  const handleLetter = async () => {
    setLetterLoading(true);
    try {
      const room = state.selectedRoom?.name ?? (locale === 'ru' ? 'ваш номер' : 'your suite');
      await downloadLetterPdf({
        guestName: state.guestName || t('guest'),
        stayDuration: state.stayDuration,
        roomName: room,
        userPhoto: state.userPhoto,
        date: today,
        dear: t('dear'),
        body1: t('letterBody1', { days: state.stayDuration }),
        body2: t('letterBody2', { room }),
        closing: t('letterClosing'),
        signature: t('letterSignature'),
      });
    } finally {
      setLetterLoading(false);
    }
  };

  const handleTshirtClick = () => {
    if (loading) return;
    if (!photoFile) {
      setHint(t('tshirtNeedPhoto'));
      return;
    }
    setHint(null);
    openVip('resort-tshirt');
  };

  const handleVipSuccess = async () => {
    const photo = photoFile;
    const item = modalItem;
    if (!item || !photo) return;

    addPurchase(item);
    closeVip();
    setLoading(true);
    setTshirtUrl(null);
    setDownloadUrl(null);
    setError(null);
    try {
      const resized = await resizeImage(photo);
      const result = await generateResortTshirtPhoto(resized, state.sessionId);
      setTshirtUrl(result.url);
      setDownloadUrl(result.downloadUrl);
      addGeneratedImage({ id: result.id, scene: 'vip-tshirt', url: result.url, format: 'jpg' });
    } catch (err) {
      setError(err instanceof Error ? err.message : t('tshirtGenerateError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&auto=format&q=85" alt="" className="w-full h-full object-cover" style={{ filter: 'sepia(0.2) saturate(1.3)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(30,10,5,0.5) 0%, rgba(6,15,30,0.97) 100%)' }} />
      </div>
      <div className="relative z-10 min-h-full flex flex-col items-center px-4 pt-20 pb-8">
        <div className="w-full max-w-xl">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl mb-5" style={{ background: 'rgba(6,15,30,0.88)', border: '1px solid rgba(201,168,76,0.3)' }}>
            <p className="text-[11px] tracking-widest mb-4" style={{ color: 'rgba(245,240,232,0.4)' }}>{today.toUpperCase()}</p>
            <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>
              {t('dear')} {state.guestName || t('guest')},
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(245,240,232,0.65)' }}>
              It has been our greatest honour to welcome you to Azure Pearl Resort &amp; Spa.
              In your {state.stayDuration} days with us, we hope you discovered a sanctuary crafted for your soul.
            </p>
            {state.selectedRoom && (
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(245,240,232,0.65)' }}>
                Your {state.selectedRoom.name} was yours alone.
                {state.purchasedItems.length > 0 && ` ${state.purchasedItems.length} VIP surprises enriched your journey.`}
              </p>
            )}
            <p className="italic" style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C' }}>
              {butlerName} 🎩
            </p>
          </motion.div>

          <div className="flex flex-col gap-3 mb-5">
            <button
              type="button"
              onClick={handleLetter}
              disabled={letterLoading}
              className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold disabled:opacity-60"
              style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C' }}
            >
              <Download size={18} /> {letterLoading ? t('downloadingLetter') : t('downloadLetter')}
            </button>
            <button
              type="button"
              onClick={handleTshirtClick}
              className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold text-center"
              style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', opacity: loading ? 0.6 : 1 }}
            >
              <Shirt size={18} /> {t('tshirtOffer')} · {tv('price')}
            </button>
          </div>

          {!photoFile && (
            <div className="p-5 rounded-2xl mb-5 text-center" style={{ background: 'rgba(6,15,30,0.8)', border: '1px solid rgba(201,168,76,0.2)' }}>
              <PhotoUploadComponent
                currentPhoto={state.userPhoto}
                onUpload={(file, preview) => {
                  setPhotoFile(file);
                  setHint(null);
                  updateState({ userPhoto: preview });
                }}
              />
            </div>
          )}

          {hint && (
            <p className="text-xs mb-4 text-center" style={{ color: 'rgba(245,240,232,0.4)' }}>{hint}</p>
          )}

          <div className="mb-5">
            <AIImagePreview loading={loading} imageUrl={tshirtUrl} downloadUrl={downloadUrl} format="jpg" />
            {error && (
              <p className="text-xs text-center mt-3" style={{ color: '#e57373' }}>{error}</p>
            )}
          </div>

          <button onClick={() => { resetJourney(); router.push(`/${locale}/butler-selection`); }} className="w-full py-4 rounded-full font-semibold text-sm tracking-widest" style={{ background: 'rgba(245,240,232,0.08)', color: 'rgba(245,240,232,0.6)', border: '1px solid rgba(245,240,232,0.15)' }}>
            {t('restart')}
          </button>
        </div>
      </div>
      <VIPUpgradeModal open={open} item={modalItem} sessionId={state.sessionId} onClose={closeVip} onSuccess={handleVipSuccess} />
    </div>
  );
}
