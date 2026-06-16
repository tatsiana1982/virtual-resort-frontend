'use client';

import { motion } from 'framer-motion';
import { Download, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface AIImagePreviewProps {
  loading: boolean;
  imageUrl?: string | null;
  downloadUrl?: string | null;
  format?: 'jpg' | 'png';
  onDownload?: () => void;
}

export function AIImagePreview({ loading, imageUrl, downloadUrl, format = 'jpg', onDownload }: AIImagePreviewProps) {
  const t = useTranslations('common');

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center p-8 rounded-2xl gap-3"
        style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(201,168,76,0.15)' }}
      >
        <Loader2 className="animate-spin" size={32} color="#C9A84C" />
        <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '13px' }}>{t('generating')}</p>
      </motion.div>
    );
  }

  if (!imageUrl) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-2xl overflow-hidden"
      style={{ border: '1px solid rgba(201,168,76,0.3)' }}
    >
      <img src={imageUrl} alt="AI generated resort scene" className="w-full h-48 object-cover" />
      <div className="p-3 flex justify-end gap-2" style={{ background: 'rgba(6,15,30,0.8)' }}>
        <a
          href={downloadUrl || imageUrl}
          download={`azure-pearl.${format}`}
          onClick={onDownload}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e' }}
        >
          <Download size={14} />
          {t('download')} {format.toUpperCase()}
        </a>
      </div>
    </motion.div>
  );
}
