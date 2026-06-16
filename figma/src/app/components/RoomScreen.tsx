import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import { ScreenProps, ROOMS } from './types';

const ROOM_EXTRAS = [
  { id: 'mocktail', name: 'Welcome Mocktail', description: 'Signature tropical creation waiting in your suite', price: 45, emoji: '🍹' },
  { id: 'gift', name: 'Curated Gift Basket', description: 'Hand-selected local artisan products and resort amenities', price: 120, emoji: '🎁' },
  { id: 'welcome-card', name: 'Personalised Welcome Card', description: 'Calligraphed note with your name and a heartfelt message', price: 35, emoji: '💌' },
];

const ROOM_INTERIORS: Record<string, { image: string; ambience: string }> = {
  'overwater-bungalow': {
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&h=800&fit=crop&auto=format',
    ambience: 'The sound of gentle waves beneath your suite fills the air. Sunlight dances through the glass floor panels.',
  },
  'royal-beach-villa': {
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&h=800&fit=crop&auto=format',
    ambience: 'The fragrance of frangipani drifts through open shutters. Your private stretch of beach awaits just beyond.',
  },
  'garden-sanctuary': {
    image: 'https://images.unsplash.com/photo-1540541338537-41120d1fc163?w=1200&h=800&fit=crop&auto=format',
    ambience: 'Birdsong and the rustle of tropical palms create a living symphony outside your garden terrace.',
  },
  'penthouse-haven': {
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&auto=format',
    ambience: 'The entire island panorama unfolds before you. Clouds drift at eye level across your rooftop terrace.',
  },
  'lagoon-treehouse': {
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&h=800&fit=crop&auto=format',
    ambience: 'The lagoon shimmers in emerald below as a gentle breeze sways the ancient palms surrounding your sanctuary.',
  },
};

export function RoomScreen({ state, onNavigate, onAddPurchase }: ScreenProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(state.selectedRoom?.id ?? null);
  const [insideRoom, setInsideRoom] = useState(false);
  const [showExtras, setShowExtras] = useState(false);
  const [addedExtras, setAddedExtras] = useState<Set<string>>(new Set());

  const activeRoom = ROOMS.find(r => r.id === selectedRoomId);

  const handleEnterRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setInsideRoom(true);
  };

  const handleAddExtra = (extra: typeof ROOM_EXTRAS[0]) => {
    if (addedExtras.has(extra.id)) return;
    setAddedExtras(prev => new Set([...prev, extra.id]));
    onAddPurchase({ id: `room-extra-${extra.id}`, name: extra.name, price: extra.price, category: 'Room Extras', emoji: extra.emoji });
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        {insideRoom && activeRoom ? (
          /* Room interior view */
          <motion.div
            key="interior"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0"
          >
            <img
              src={ROOM_INTERIORS[activeRoom.id]?.image ?? activeRoom.image}
              alt={activeRoom.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.3) 0%, rgba(6,15,30,0.1) 40%, rgba(6,15,30,0.8) 100%)' }} />

            {/* Back button */}
            <button
              onClick={() => setInsideRoom(false)}
              className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(6,15,30,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(201,168,76,0.25)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
            >
              <ArrowLeft size={14} /> Back to Suites
            </button>

            {/* Room info */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="max-w-lg mx-auto rounded-2xl p-6"
                style={{ background: 'rgba(6,15,30,0.82)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.25)' }}
              >
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '10px', letterSpacing: '3px', marginBottom: '6px' }}>YOUR SUITE</p>
                <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>{activeRoom.name}</h2>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '13px', lineHeight: 1.6, marginBottom: '14px' }}>
                  {ROOM_INTERIORS[activeRoom.id]?.ambience}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {activeRoom.features.map(f => (
                    <span key={f} className="px-3 py-1 rounded-full" style={{
                      background: 'rgba(201,168,76,0.12)',
                      border: '1px solid rgba(201,168,76,0.25)',
                      color: '#C9A84C',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '11px',
                    }}>{f}</span>
                  ))}
                </div>

                {/* Extras CTA */}
                <button
                  onClick={() => setShowExtras(true)}
                  className="w-full py-3 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
                    color: '#060f1e',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '2px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  ENHANCE YOUR SUITE ✨
                </button>
              </motion.div>
            </div>

            {/* Extras modal */}
            <AnimatePresence>
              {showExtras && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 flex items-end justify-center z-50 px-4 pb-4"
                  style={{ background: 'rgba(6,15,30,0.7)', backdropFilter: 'blur(8px)' }}
                  onClick={() => setShowExtras(false)}
                >
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="w-full max-w-md rounded-3xl p-6"
                    style={{ background: '#0d1f38', border: '1px solid rgba(201,168,76,0.3)' }}
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '20px', fontWeight: 600 }}>Suite Enhancements</h3>
                      <button onClick={() => setShowExtras(false)} style={{ color: 'rgba(245,240,232,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                    </div>
                    <div className="flex flex-col gap-3">
                      {ROOM_EXTRAS.map(extra => (
                        <motion.button
                          key={extra.id}
                          onClick={() => handleAddExtra(extra)}
                          whileHover={!addedExtras.has(extra.id) ? { scale: 1.01 } : {}}
                          className="flex items-center gap-3 p-4 rounded-xl text-left"
                          style={{
                            background: addedExtras.has(extra.id) ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)',
                            border: addedExtras.has(extra.id) ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(245,240,232,0.08)',
                            cursor: addedExtras.has(extra.id) ? 'default' : 'pointer',
                          }}
                        >
                          <span className="text-2xl">{extra.emoji}</span>
                          <div className="flex-1">
                            <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 500 }}>{extra.name}</p>
                            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '11px', marginTop: '2px' }}>{extra.description}</p>
                          </div>
                          <div className="text-right">
                            <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '14px', fontWeight: 600 }}>${extra.price}</p>
                            {addedExtras.has(extra.id) && <p style={{ color: '#C9A84C', fontSize: '11px' }}>✓ Added</p>}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Room selection view */
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 overflow-y-auto"
            style={{ scrollbarWidth: 'none', background: 'linear-gradient(180deg, #060f1e 0%, #0a1628 100%)' }}
          >
            <div className="min-h-full px-4 py-8">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8 max-w-2xl mx-auto">
                <button
                  onClick={() => onNavigate('resort-hub')}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
                >
                  <ArrowLeft size={14} /> Resort Hub
                </button>
                <div>
                  <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '28px', fontWeight: 600 }}>Your Suite</h1>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px' }}>Five extraordinary sanctuaries await</p>
                </div>
              </div>

              {/* Room cards */}
              <div className="max-w-2xl mx-auto flex flex-col gap-5">
                {ROOMS.map((room, i) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl overflow-hidden"
                    style={{
                      border: state.selectedRoom?.id === room.id ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(245,240,232,0.08)',
                      boxShadow: state.selectedRoom?.id === room.id ? '0 0 30px rgba(201,168,76,0.15)' : 'none',
                    }}
                  >
                    <div className="relative h-52">
                      <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(6,15,30,0.6) 0%, transparent 60%)' }} />
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full" style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(201,168,76,0.3)' }}>
                        <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '16px', fontWeight: 600 }}>${room.pricePerNight}</span>
                        <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '11px' }}>/night</span>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '10px', letterSpacing: '2px', marginBottom: '4px' }}>{room.size}</p>
                        <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '20px', fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{room.name}</h3>
                      </div>
                    </div>

                    <div className="p-5" style={{ background: 'rgba(10,22,40,0.95)' }}>
                      <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '13px', lineHeight: 1.6, marginBottom: '12px' }}>{room.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {room.features.map(f => (
                          <span key={f} className="px-3 py-1 rounded-full" style={{
                            background: 'rgba(201,168,76,0.08)',
                            border: '1px solid rgba(201,168,76,0.2)',
                            color: 'rgba(201,168,76,0.8)',
                            fontFamily: 'DM Sans, sans-serif',
                            fontSize: '10px',
                            letterSpacing: '0.5px',
                          }}>{f}</span>
                        ))}
                      </div>
                      <motion.button
                        onClick={() => handleEnterRoom(room.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3 rounded-xl"
                        style={{
                          background: state.selectedRoom?.id === room.id
                            ? 'linear-gradient(135deg, #C9A84C, #E8C878)'
                            : 'rgba(201,168,76,0.1)',
                          border: '1px solid rgba(201,168,76,0.3)',
                          color: state.selectedRoom?.id === room.id ? '#060f1e' : '#C9A84C',
                          fontFamily: 'DM Sans, sans-serif',
                          fontSize: '12px',
                          fontWeight: 600,
                          letterSpacing: '2px',
                          cursor: 'pointer',
                        }}
                      >
                        ENTER SUITE →
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
