'use client';

import { useState, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { PhotoUploadComponent } from '@/components/media/PhotoUploadComponent';
import { AIImagePreview } from '@/components/media/AIImagePreview';
import { generateImage } from '@/utils/api';

export function PoolScreen() {
  const t = useTranslations('pool');
  const { state, updateState, addGeneratedImage } = useJourney();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const photoRef = useRef<File | null>(null);

  const handleGenerate = async () => {
    if (!photoRef.current) return;
    setLoading(true);
    try {
      const result = await generateImage(photoRef.current, 'pool', 'jpg', state.sessionId);
      setImageUrl(result.url);
      addGeneratedImage({ id: result.id, scene: 'pool', url: result.url, format: 'jpg' });
    } catch {
      setImageUrl(state.userPhoto);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop&auto=format&q=85" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(6,15,30,0.4) 0%, rgba(6,15,30,0.9) 100%)' }} />
      </div>
      <div className="relative z-10 min-h-full px-4 pt-20 pb-8 max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>{t('title')}</h1>
        <PhotoUploadComponent currentPhoto={state.userPhoto} onUpload={(file, preview) => { photoRef.current = file; updateState({ userPhoto: preview }); }} />
        <button onClick={handleGenerate} disabled={!state.userPhoto || loading} className="w-full mt-4 py-3 rounded-full font-semibold text-sm" style={{ background: state.userPhoto ? 'linear-gradient(135deg, #C9A84C, #E8C878)' : 'rgba(245,240,232,0.1)', color: state.userPhoto ? '#060f1e' : 'rgba(245,240,232,0.3)' }}>
          {t('generatePhoto')}
        </button>
        <div className="mt-4">
          <AIImagePreview loading={loading} imageUrl={imageUrl} format="jpg" />
        </div>
      </div>
    </div>
  );
}
