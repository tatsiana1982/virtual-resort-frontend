'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { PhotoUploadComponent } from '@/components/media/PhotoUploadComponent';
import { AIImagePreview } from '@/components/media/AIImagePreview';
import { VIPUpgradeModal } from '@/components/modals/VIPUpgradeModal';
import { generateVipTransferPhoto } from '@/utils/api';
import { dataUrlToFile } from '@/utils/dataUrlToFile';
import { resizeImage } from '@/utils/resizeImage';
import { useVip } from '@/utils/useVip';

const TRANSFERS = [
  { id: 'luxury-car' as const, name: 'Rolls-Royce Cullinan', emoji: '🚗' },
  { id: 'speedboat' as const, name: 'Private Speedboat', emoji: '🚤' },
];

export function ArrivalScreen() {
  const t = useTranslations('arrival');
  const tv = useTranslations('vip');
  const locale = useLocale();
  const router = useRouter();
  const { state, updateState, addPurchase, addGeneratedImage } = useJourney();
  const { modalItem, open, openVip, closeVip } = useVip();
  const [selectedTransfer, setSelectedTransfer] = useState<'luxury-car' | 'speedboat' | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [vipHint, setVipHint] = useState<string | null>(null);
  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';

  const vipReady = Boolean(photoFile && selectedTransfer);

  useEffect(() => {
    if (!state.userPhoto || photoFile) return;
    let cancelled = false;
    dataUrlToFile(state.userPhoto).then((file) => {
      if (!cancelled) setPhotoFile(file);
    });
    return () => {
      cancelled = true;
    };
  }, [state.userPhoto, photoFile]);

  const handleVipClick = () => {
    if (loading) return;
    if (vipReady) {
      setVipHint(null);
      openVip('vip-arrival');
      return;
    }
    if (!photoFile) setVipHint(t('vipNeedPhoto'));
    else if (!selectedTransfer) setVipHint(t('vipNeedTransfer'));
    else setVipHint(t('vipHint'));
  };

  const handleVipSuccess = async () => {
    const photo = photoFile;
    const transfer = selectedTransfer;
    const item = modalItem;
    if (!item || !photo || !transfer) return;

    addPurchase(item);
    closeVip();
    setLoading(true);
    setImageUrl(null);
    setDownloadUrl(null);
    setError(null);
    try {
      const resized = await resizeImage(photo);
      const result = await generateVipTransferPhoto(resized, transfer, state.sessionId);
      setImageUrl(result.url);
      setDownloadUrl(result.downloadUrl);
      addGeneratedImage({
        id: result.id,
        scene: `vip-transfer-${transfer}`,
        url: result.url,
        format: 'jpg',
      });
    } catch (err) {
      setImageUrl(null);
      setDownloadUrl(null);
      setError(err instanceof Error ? err.message : t('generateError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&auto=format&q=85" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.4) 0%, rgba(6,15,30,0.92) 100%)' }} />
      </div>
      <div className="relative z-10 min-h-full flex flex-col items-center justify-end pb-8 px-4 pt-20">
        <div className="w-full max-w-xl">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-6 p-5 rounded-2xl" style={{ background: 'rgba(6,15,30,0.75)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <span className="text-2xl">{state.butlerGender === 'female' ? '🌸' : '🎩'}</span>
            <p className="text-sm" style={{ color: 'rgba(245,240,232,0.7)' }}>{butlerName}: {t('title')}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl mb-4 text-center" style={{ background: 'rgba(6,15,30,0.8)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <h2 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('uploadPhoto')}</h2>
            <p className="text-xs mb-4" style={{ color: 'rgba(245,240,232,0.5)' }}>{t('uploadHint')}</p>
            <PhotoUploadComponent
              currentPhoto={state.userPhoto}
              onUpload={(file, preview) => {
                setPhotoFile(file);
                setVipHint(null);
                updateState({ userPhoto: preview });
              }}
            />
          </motion.div>
          <div className="mb-4">
            <p className="text-[11px] tracking-widest mb-3" style={{ color: 'rgba(245,240,232,0.5)' }}>{t('transfer')}</p>
            <div className="grid grid-cols-2 gap-3">
              {TRANSFERS.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => {
                    setSelectedTransfer(tr.id);
                    setVipHint(null);
                  }}
                  className="p-4 rounded-xl text-left"
                  style={{ background: selectedTransfer === tr.id ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)', border: `1px solid ${selectedTransfer === tr.id ? 'rgba(201,168,76,0.4)' : 'rgba(245,240,232,0.08)'}` }}
                >
                  <span className="text-2xl">{tr.emoji}</span>
                  <p className="text-sm mt-2" style={{ color: '#F5F0E8' }}>{tr.name}</p>
                  <p className="text-xs mt-1" style={{ color: '#0e8a94' }}>{t('free')}</p>
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleVipClick}
            aria-disabled={!vipReady || loading}
            className="w-full p-4 rounded-xl mb-2 text-left flex items-center gap-3"
            style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.06))',
              border: '1px solid rgba(201,168,76,0.3)',
              opacity: vipReady && !loading ? 1 : 0.5,
              cursor: loading ? 'wait' : 'pointer',
            }}
          >
            <span className="text-2xl">🌟</span>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: '#C9A84C' }}>{tv('arrival')}</p>
              <p className="text-xs" style={{ color: 'rgba(245,240,232,0.5)' }}>{tv('price')}</p>
            </div>
          </button>
          {(!vipReady || vipHint) && (
            <p className="text-xs mb-4 text-center" style={{ color: 'rgba(245,240,232,0.4)' }}>
              {vipHint ?? t('vipHint')}
            </p>
          )}
          <div className="mb-4">
            <AIImagePreview loading={loading} imageUrl={imageUrl} downloadUrl={downloadUrl} format="jpg" />
            {error && (
              <p className="text-xs text-center mt-3" style={{ color: '#e57373' }}>
                {error}
              </p>
            )}
          </div>
          <motion.button onClick={() => router.push(`/${locale}/resort-hub`)} whileHover={{ scale: 1.03 }} className="w-full py-4 rounded-full font-semibold text-sm tracking-widest" style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e' }}>
            {t('continue')} →
          </motion.button>
        </div>
      </div>
      <VIPUpgradeModal open={open} item={modalItem} sessionId={state.sessionId} onClose={closeVip} onSuccess={handleVipSuccess} />
    </div>
  );
}
