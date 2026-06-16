'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

interface ServiceConfirmationProps {
  title: string;
  message?: string;
}

export function ServiceConfirmation({ title, message }: ServiceConfirmationProps) {
  const t = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl text-center"
      style={{ background: 'rgba(14,138,148,0.12)', border: '1px solid rgba(14,138,148,0.35)' }}
    >
      <CheckCircle2 size={32} color="#0e8a94" className="mx-auto mb-3" />
      <p className="text-base font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}>
        {title}
      </p>
      {message && (
        <p className="text-xs mb-4" style={{ color: 'rgba(245,240,232,0.6)' }}>
          {message}
        </p>
      )}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => router.push(`/${locale}/resort-hub`)}
        className="w-full py-3 rounded-full font-semibold text-sm"
        style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e' }}
      >
        {t('backToResort')}
      </motion.button>
    </motion.div>
  );
}
