import { motion } from 'motion/react';
import { Share2, Heart, Download } from 'lucide-react';
import { ScreenProps } from './types';

export function GoodbyeScreen({ state, onNavigate }: ScreenProps) {
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';
  const butlerEmoji = state.butlerGender === 'female' ? '🌸' : '🎩';

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl sunset farewell"
          className="w-full h-full object-cover"
          style={{ filter: 'sepia(0.2) saturate(1.3) hue-rotate(-5deg)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(30,10,5,0.5) 0%, rgba(6,15,30,0.7) 50%, rgba(6,15,30,0.97) 100%)' }} />
      </div>

      <div className="relative z-10 min-h-full flex flex-col items-center justify-end px-4 py-8">
        <div className="w-full max-w-xl">
          {/* Letter card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="p-8 rounded-3xl mb-5"
            style={{
              background: 'rgba(6,15,30,0.88)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(201,168,76,0.3)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
            }}
          >
            {/* Resort seal */}
            <div className="text-center mb-6">
              <div className="inline-block relative">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="38" stroke="#C9A84C" strokeWidth="1" fill="none" opacity="0.4" />
                  <circle cx="40" cy="40" r="30" stroke="#C9A84C" strokeWidth="1" fill="none" opacity="0.6" />
                  <ellipse cx="40" cy="40" rx="16" ry="10" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
                  <circle cx="40" cy="40" r="4" fill="#C9A84C" />
                  <path d="M30 40 Q40 32 50 40" stroke="#C9A84C" strokeWidth="1" fill="none" />
                </svg>
              </div>
            </div>

            {/* Letter content */}
            <div style={{ borderLeft: '2px solid rgba(201,168,76,0.3)', paddingLeft: '20px', marginBottom: '24px' }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px', letterSpacing: '2px', marginBottom: '16px' }}>
                {today.toUpperCase()}
              </p>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>
                Dear {state.guestName || 'Distinguished Guest'},
              </p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.65)', fontSize: '14px', lineHeight: 1.9, marginBottom: '14px' }}>
                It has been our greatest honour to welcome you to Azure Pearl Resort & Spa.
                In your {state.stayDuration} days with us, we hope you discovered not just a destination,
                but a sanctuary — a place where time slows, beauty surrounds, and every
                moment is crafted for your soul.
              </p>
              {state.selectedRoom && (
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.65)', fontSize: '14px', lineHeight: 1.9, marginBottom: '14px' }}>
                  Your {state.selectedRoom.name} was yours alone — a private universe above the waters.
                  {state.purchasedItems.length > 0 && ` The ${state.purchasedItems.length} experiences you chose have been added to your personal resort album.`}
                </p>
              )}
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.65)', fontSize: '14px', lineHeight: 1.9, marginBottom: '20px' }}>
                The ocean whispers your name, and the palms bend in farewell.
                Until we see you again — wherever the tides take you, carry
                the peace of Azure Pearl in your heart.
              </p>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '16px', fontStyle: 'italic' }}>
                With warmth and gratitude,
              </p>
              <div className="flex items-center gap-3 mt-3">
                <span className="text-2xl">{butlerEmoji}</span>
                <div>
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 600 }}>{butlerName}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '12px' }}>Personal Butler · Azure Pearl Resort</p>
                </div>
              </div>
            </div>

            {/* Photo memory */}
            {state.userPhoto && (
              <div className="mb-5">
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px', letterSpacing: '2px', marginBottom: '10px' }}>YOUR RESORT MEMORY</p>
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                  <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop&auto=format"
                    alt="Your resort memory"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 w-14 h-14 rounded-full overflow-hidden border-2" style={{ borderColor: '#C9A84C' }}>
                    <img src={state.userPhoto} alt="You" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full" style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,168,76,0.3)' }}>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '10px', letterSpacing: '1px' }}>✨ AI GENERATED MEMORY</p>
                  </div>
                </div>
              </div>
            )}

            {/* Share buttons */}
            <div className="flex gap-3">
              <button
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl"
                style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}
              >
                <Share2 size={14} /> Share
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl"
                style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}
              >
                <Download size={14} /> Download
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl"
                style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}
              >
                <Heart size={14} /> Save
              </button>
            </div>
          </motion.div>

          {/* Return home */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onClick={() => onNavigate('butler-selection')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C878 50%, #C9A84C 100%)',
              color: '#060f1e',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '2px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 32px rgba(201,168,76,0.4)',
            }}
          >
            BEGIN A NEW JOURNEY →
          </motion.button>
        </div>
      </div>
    </div>
  );
}
