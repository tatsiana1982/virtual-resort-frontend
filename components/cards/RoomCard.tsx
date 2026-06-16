'use client';

import { motion } from 'framer-motion';
import { RoomOption } from '@/utils/types';

interface RoomCardProps {
  room: RoomOption;
  selected: boolean;
  onSelect: () => void;
  freeLabel?: string;
}

export function RoomCard({ room, selected, onSelect, freeLabel = 'Included' }: RoomCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative rounded-xl overflow-hidden text-left w-full"
      style={{
        border: selected ? '2px solid #C9A84C' : '2px solid rgba(245,240,232,0.1)',
        boxShadow: selected ? '0 0 20px rgba(201,168,76,0.3)' : 'none',
      }}
    >
      <img src={room.image} alt={room.name} className="w-full h-24 object-cover" />
      <div className="p-3" style={{ background: selected ? 'rgba(201,168,76,0.12)' : 'rgba(6,15,30,0.6)' }}>
        <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 600, lineHeight: 1.3 }}>
          {room.name}
        </p>
        <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#0e8a94', fontSize: '12px', marginTop: '3px' }}>{freeLabel}</p>
      </div>
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#C9A84C' }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2.5 2.5L8 2.5" stroke="#060f1e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </motion.button>
  );
}
