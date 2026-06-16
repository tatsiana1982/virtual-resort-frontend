'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ServiceCardProps {
  name: string;
  description: string;
  emoji: string;
  tag?: string;
  actionLabel: string;
  doneLabel: string;
  isDone: boolean;
  onAction: () => void;
  disabled?: boolean;
  vipLabel?: string;
  isVip?: boolean;
  onVip?: () => void;
}

export function ServiceCard({
  name,
  description,
  emoji,
  tag,
  actionLabel,
  doneLabel,
  isDone,
  onAction,
  disabled = false,
  vipLabel,
  isVip,
  onVip,
}: ServiceCardProps) {
  return (
    <motion.div
      className="p-4 rounded-2xl"
      style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.08)' }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '15px', fontWeight: 600 }}>{name}</p>
            {tag && (
              <span className="px-2 py-0.5 rounded-full text-[10px]" style={{ background: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
                {tag}
              </span>
            )}
          </div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '12px', marginTop: '4px', lineHeight: 1.5 }}>
            {description}
          </p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <motion.button
              type="button"
              onClick={onAction}
              disabled={isDone || disabled}
              whileTap={isDone || disabled ? undefined : { scale: 0.95 }}
              className="px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1.5"
              style={{
                background: isDone ? 'rgba(14,138,148,0.25)' : 'rgba(201,168,76,0.15)',
                color: isDone ? '#0e8a94' : '#C9A84C',
                border: `1px solid ${isDone ? 'rgba(14,138,148,0.45)' : 'rgba(201,168,76,0.3)'}`,
                opacity: disabled && !isDone ? 0.5 : 1,
              }}
            >
              {isDone && <Check size={12} strokeWidth={3} />}
              {isDone ? doneLabel : actionLabel}
            </motion.button>
            {isVip && onVip && vipLabel && (
              <motion.button
                type="button"
                onClick={onVip}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full text-xs font-medium"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e' }}
              >
                {vipLabel}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
