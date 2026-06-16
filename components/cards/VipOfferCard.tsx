'use client';

import { motion } from 'framer-motion';

interface VipOfferCardProps {
  emoji: string;
  title: string;
  price: string;
  onClick: () => void;
  className?: string;
}

export function VipOfferCard({ emoji, title, price, onClick, className = 'mb-6' }: VipOfferCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`w-full p-4 rounded-2xl flex items-center gap-3 text-left ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.06))',
        border: '1px solid rgba(201,168,76,0.3)',
      }}
    >
      <span className="text-2xl">{emoji}</span>
      <div>
        <p className="text-sm font-semibold" style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C' }}>
          {title}
        </p>
        <p className="text-xs" style={{ color: 'rgba(245,240,232,0.5)' }}>{price}</p>
      </div>
    </motion.button>
  );
}
