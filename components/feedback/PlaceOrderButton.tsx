'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface PlaceOrderButtonProps {
  label: string;
  count: number;
  loading?: boolean;
  onClick: () => void;
}

export function PlaceOrderButton({ label, count, loading = false, onClick }: PlaceOrderButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={loading}
      className="w-full mt-4 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2"
      style={{
        background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
        color: '#060f1e',
        opacity: loading ? 0.7 : 1,
      }}
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : null}
      {label} ({count})
    </motion.button>
  );
}
