import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Star, Calendar, Users } from 'lucide-react';
import { ScreenProps, ROOMS } from './types';

const RESORT_LOGO_LIGHT = () => (
  <svg width="200" height="55" viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="30" rx="22" ry="14" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.7" />
    <ellipse cx="30" cy="30" rx="14" ry="8" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.9" />
    <circle cx="30" cy="30" r="4" fill="#C9A84C" />
    <path d="M18 30 Q30 20 42 30" stroke="#C9A84C" strokeWidth="1.2" fill="none" />
    <text x="62" y="22" fontFamily="Playfair Display, serif" fontSize="16" fontWeight="600" fill="#C9A84C" letterSpacing="3">AZURE PEARL</text>
    <text x="62" y="40" fontFamily="DM Sans, sans-serif" fontSize="9" fontWeight="400" fill="#F5F0E8" letterSpacing="5" opacity="0.8">RESORT &amp; SPA</text>
    <line x1="62" y1="46" x2="210" y2="46" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5" />
  </svg>
);

export function WelcomeScreen({ state, onNavigate, onUpdateState }: ScreenProps) {
  const [selectedRoomId, setSelectedRoomId] = useState(state.selectedRoom?.id ?? '');
  const [duration, setDuration] = useState(state.stayDuration || 5);
  const [guestName, setGuestName] = useState(state.guestName || '');
  const [checkIn, setCheckIn] = useState(state.checkInDate || '2025-08-15');

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId);
  const total = selectedRoom ? selectedRoom.pricePerNight * duration : 0;

  const handleBook = () => {
    if (!selectedRoomId || !guestName.trim()) return;
    onUpdateState({
      selectedRoom: selectedRoom ?? null,
      stayDuration: duration,
      guestName: guestName.trim(),
      checkInDate: checkIn,
    });
    onNavigate('flight');
  };

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Resort - Maldives overwater bungalows"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.5) 0%, rgba(6,15,30,0.3) 40%, rgba(6,15,30,0.75) 100%)' }} />
      </div>

      <div className="relative z-10 min-h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-8 pb-4">
          <RESORT_LOGO_LIGHT />
          <div className="flex items-center gap-2" style={{ color: '#C9A84C' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#C9A84C" />)}
          </div>
        </div>

        {/* Hero */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '11px', letterSpacing: '4px', marginBottom: '14px' }}>
              MALDIVES · BALI · SEYCHELLES
            </p>
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: 'clamp(36px, 7vw, 72px)', fontWeight: 600, lineHeight: 1.1, marginBottom: '18px' }}>
              Start Your<br />Virtual Stay
            </h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.7)', fontSize: '16px', maxWidth: '480px', lineHeight: 1.7, marginBottom: '32px' }}>
              An immersive 5-star resort experience crafted exclusively for you.
              Every detail, every moment — curated to perfection.
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ color: 'rgba(245,240,232,0.5)' }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </motion.div>
        </div>

        {/* Booking card */}
        <div className="px-4 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl mx-auto rounded-3xl p-6 md:p-8"
            style={{
              background: 'rgba(6,15,30,0.75)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(201,168,76,0.25)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
            }}
          >
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '22px', fontWeight: 600, marginBottom: '24px' }}>
              Reserve Your Paradise
            </h2>

            {/* Guest name */}
            <div className="mb-5">
              <label style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '11px', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
                GUEST NAME
              </label>
              <input
                value={guestName}
                onChange={e => setGuestName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                style={{
                  background: 'rgba(245,240,232,0.07)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  color: '#F5F0E8',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '15px',
                }}
              />
            </div>

            {/* Room selection */}
            <div className="mb-5">
              <label style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '11px', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
                SELECT YOUR SUITE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {ROOMS.map(room => (
                  <motion.button
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative rounded-xl overflow-hidden text-left"
                    style={{
                      border: selectedRoomId === room.id ? '2px solid #C9A84C' : '2px solid rgba(245,240,232,0.1)',
                      boxShadow: selectedRoomId === room.id ? '0 0 20px rgba(201,168,76,0.3)' : 'none',
                    }}
                  >
                    <img src={room.image} alt={room.name} className="w-full h-24 object-cover" />
                    <div className="p-3" style={{ background: selectedRoomId === room.id ? 'rgba(201,168,76,0.12)' : 'rgba(6,15,30,0.6)' }}>
                      <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 600, lineHeight: 1.3 }}>{room.name}</p>
                      <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '12px', marginTop: '3px' }}>${room.pricePerNight}/night</p>
                    </div>
                    {selectedRoomId === room.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#C9A84C' }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 2.5" stroke="#060f1e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Date + Duration row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '11px', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <Calendar size={12} /> CHECK-IN DATE
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={e => setCheckIn(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl outline-none"
                  style={{
                    background: 'rgba(245,240,232,0.07)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: '#F5F0E8',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '15px',
                    colorScheme: 'dark',
                  }}
                />
              </div>
              <div>
                <label style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '11px', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <Users size={12} /> STAY DURATION
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'rgba(245,240,232,0.07)', border: '1px solid rgba(201,168,76,0.2)' }}>
                  <button onClick={() => setDuration(d => Math.max(1, d - 1))} className="w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: 'rgba(201,168,76,0.2)', color: '#C9A84C' }}>−</button>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '15px', flex: 1, textAlign: 'center' }}>{duration} {duration === 1 ? 'night' : 'nights'}</span>
                  <button onClick={() => setDuration(d => Math.min(30, d + 1))} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(201,168,76,0.2)', color: '#C9A84C' }}>+</button>
                </div>
              </div>
            </div>

            {/* Price + CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
              <div>
                {selectedRoom ? (
                  <>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>
                      {duration} nights · {selectedRoom.name}
                    </p>
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '28px', fontWeight: 600 }}>
                      ${total.toLocaleString()}
                    </p>
                  </>
                ) : (
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '14px' }}>Select a suite to see pricing</p>
                )}
              </div>
              <motion.button
                onClick={handleBook}
                disabled={!selectedRoomId || !guestName.trim()}
                whileHover={selectedRoomId && guestName.trim() ? { scale: 1.04 } : {}}
                whileTap={selectedRoomId && guestName.trim() ? { scale: 0.97 } : {}}
                className="px-10 py-4 rounded-full"
                style={{
                  background: selectedRoomId && guestName.trim()
                    ? 'linear-gradient(135deg, #C9A84C 0%, #E8C878 50%, #C9A84C 100%)'
                    : 'rgba(245,240,232,0.1)',
                  color: selectedRoomId && guestName.trim() ? '#060f1e' : 'rgba(245,240,232,0.3)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '2px',
                  border: 'none',
                  cursor: selectedRoomId && guestName.trim() ? 'pointer' : 'not-allowed',
                  boxShadow: selectedRoomId && guestName.trim() ? '0 8px 32px rgba(201,168,76,0.4)' : 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                BOOK NOW →
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
