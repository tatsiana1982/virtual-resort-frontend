'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PayPalButton } from '@/components/payment/PayPalButton';
import { PurchasedItem } from '@/utils/types';

interface VIPUpgradeModalProps {
  open: boolean;
  item: PurchasedItem | null;
  sessionId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function VIPUpgradeModal({ open, item, sessionId, onClose, onSuccess }: VIPUpgradeModalProps) {
  const t = useTranslations('vip');

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(6,15,30,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-md rounded-3xl p-6"
            style={{ background: '#0d1f38', border: '1px solid rgba(201,168,76,0.3)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-3xl">{item.emoji}</span>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '20px', fontWeight: 600, marginTop: '8px' }}>
                  {item.name}
                </h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '14px', marginTop: '4px' }}>
                  {t('price')}
                </p>
              </div>
              <button onClick={onClose} style={{ color: 'rgba(245,240,232,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '13px', marginBottom: '20px', lineHeight: 1.6 }}>
              {t('unlock')}
            </p>
            <PayPalButton itemId={item.id} sessionId={sessionId} onSuccess={onSuccess} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
