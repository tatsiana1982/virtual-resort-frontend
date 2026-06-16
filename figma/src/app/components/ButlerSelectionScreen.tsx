import { motion } from 'motion/react';
import { ScreenProps } from './types';

const RESORT_LOGO = () => (
  <svg width="220" height="60" viewBox="0 0 220 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="30" rx="22" ry="14" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.6" />
    <ellipse cx="30" cy="30" rx="14" ry="8" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.8" />
    <circle cx="30" cy="30" r="4" fill="#C9A84C" />
    <path d="M18 30 Q30 20 42 30" stroke="#C9A84C" strokeWidth="1.2" fill="none" />
    <text x="62" y="22" fontFamily="Playfair Display, serif" fontSize="16" fontWeight="600" fill="#C9A84C" letterSpacing="3">AZURE PEARL</text>
    <text x="62" y="40" fontFamily="DM Sans, sans-serif" fontSize="9" fontWeight="400" fill="#F5F0E8" letterSpacing="5" opacity="0.7">RESORT &amp; SPA</text>
    <line x1="62" y1="46" x2="210" y2="46" stroke="#C9A84C" strokeWidth="0.5" opacity="0.4" />
  </svg>
);

export function ButlerSelectionScreen({ state, onNavigate, onUpdateState }: ScreenProps) {
  const selected = state.butlerGender;

  const select = (gender: 'male' | 'female') => {
    onUpdateState({ butlerGender: gender });
  };

  const handleProceed = () => {
    if (selected) onNavigate('welcome');
  };

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #060f1e 0%, #0a1e35 40%, #062028 100%)',
      }}
    >
      {/* Floating orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              left: `${10 + i * 15}%`,
              top: `${10 + i * 12}%`,
              background: i % 2 === 0
                ? 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(14,138,148,0.06) 0%, transparent 70%)',
            }}
            animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-8 px-6 w-full max-w-4xl"
      >
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <RESORT_LOGO />
          <p className="text-center" style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', letterSpacing: '2px' }}>
            WELCOME TO YOUR VIRTUAL PARADISE
          </p>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: 'clamp(24px, 5vw, 40px)', fontWeight: 600, lineHeight: 1.2 }}>
            Choose Your Personal Butler
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '14px', marginTop: '10px', letterSpacing: '0.5px' }}>
            Your dedicated AI-powered butler will accompany you throughout your entire stay
          </p>
        </div>

        {/* Butler cards */}
        <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          {[
            {
              gender: 'male' as const,
              name: 'Sebastian',
              title: 'Head Butler',
              bio: 'Refined, attentive, and impeccably trained in the art of bespoke hospitality.',
              emoji: '🎩',
              accent: '#C9A84C',
            },
            {
              gender: 'female' as const,
              name: 'Amélie',
              title: 'Senior Concierge',
              bio: 'Warm, intuitive, and dedicated to curating every moment of your perfect escape.',
              emoji: '🌸',
              accent: '#0e8a94',
            },
          ].map((butler) => (
            <motion.button
              key={butler.gender}
              onClick={() => select(butler.gender)}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="relative flex-1 max-w-sm rounded-2xl p-6 text-left cursor-pointer transition-all"
              style={{
                background: selected === butler.gender
                  ? `rgba(${butler.gender === 'male' ? '201,168,76' : '14,138,148'},0.15)`
                  : 'rgba(255,255,255,0.05)',
                border: selected === butler.gender
                  ? `2px solid ${butler.accent}`
                  : '2px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {selected === butler.gender && (
                <motion.div
                  layoutId="butler-selection-ring"
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ boxShadow: `0 0 30px ${butler.accent}40` }}
                />
              )}

              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 mx-auto"
                style={{
                  background: `linear-gradient(135deg, ${butler.accent}30, ${butler.accent}10)`,
                  border: `1px solid ${butler.accent}40`,
                }}
              >
                {butler.emoji}
              </div>

              <div className="text-center">
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '22px', fontWeight: 600 }}>
                  {butler.name}
                </h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: butler.accent, fontSize: '11px', letterSpacing: '2px', marginTop: '2px' }}>
                  {butler.title.toUpperCase()}
                </p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '13px', marginTop: '12px', lineHeight: 1.6 }}>
                  {butler.bio}
                </p>
              </div>

              {/* Selected indicator */}
              {selected === butler.gender && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: butler.accent }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#060f1e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          onClick={handleProceed}
          disabled={!selected}
          whileHover={selected ? { scale: 1.04 } : {}}
          whileTap={selected ? { scale: 0.97 } : {}}
          className="px-12 py-4 rounded-full transition-all"
          style={{
            background: selected
              ? 'linear-gradient(135deg, #C9A84C 0%, #E8C878 50%, #C9A84C 100%)'
              : 'rgba(255,255,255,0.08)',
            color: selected ? '#060f1e' : 'rgba(245,240,232,0.3)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '2px',
            border: 'none',
            cursor: selected ? 'pointer' : 'not-allowed',
            boxShadow: selected ? '0 8px 32px rgba(201,168,76,0.4)' : 'none',
          }}
        >
          BEGIN YOUR JOURNEY →
        </motion.button>
      </motion.div>
    </div>
  );
}
