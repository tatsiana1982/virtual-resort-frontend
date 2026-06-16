'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { ResortLogo } from '@/components/brand/ResortLogo';

const JOURNEY_STEP_KEYS = ['step1', 'step2', 'step3', 'step4', 'step5'] as const;

export function ButlerSelectionScreen() {
  const t = useTranslations('butler');
  const locale = useLocale();
  const router = useRouter();
  const { state, updateState } = useJourney();
  const selected = state.butlerGender;

  const butlers = [
    { gender: 'male' as const, name: t('male'), title: t('maleTitle'), bio: t('maleBio'), emoji: '🎩', accent: '#C9A84C' },
    { gender: 'female' as const, name: t('female'), title: t('femaleTitle'), bio: t('femaleBio'), emoji: '🌸', accent: '#0e8a94' },
  ];

  const handleBegin = () => {
    if (!selected) return;
    router.push(`/${locale}/welcome`);
  };

  const ctaButton = (className: string) => (
    <motion.button
      type="button"
      onClick={handleBegin}
      disabled={!selected}
      whileHover={selected ? { scale: 1.04 } : {}}
      whileTap={selected ? { scale: 0.97 } : {}}
      className={className}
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
      {t('beginJourney')} →
    </motion.button>
  );

  return (
    <div
      className="relative min-h-dvh w-full overflow-y-auto overflow-x-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0f2845 45%, #0a3040 100%)',
      }}
    >
      {/* Floating orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              left: `${10 + i * 15}%`,
              top: `${10 + i * 12}%`,
              background:
                i % 2 === 0
                  ? 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(14,138,148,0.06) 0%, transparent 70%)',
            }}
            animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-8 pb-36 sm:pb-12 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-6 w-full"
        >
          <div className="flex flex-col items-center gap-3">
            <ResortLogo />
            <p
              className="text-center text-xs tracking-[2px]"
              style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)' }}
            >
              {t('welcomeTagline')}
            </p>
          </div>

          <div
            className="w-full rounded-2xl px-5 py-4 text-center"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(201,168,76,0.2)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ fontFamily: 'Playfair Display, serif', color: 'rgba(245,240,232,0.85)' }}
            >
              {t('experienceIntro')}
            </p>
          </div>

          <div className="w-full">
            <p
              className="text-center text-[10px] tracking-[2px] mb-3"
              style={{ color: 'rgba(201,168,76,0.7)', fontFamily: 'DM Sans, sans-serif' }}
            >
              {t('journeyTitle').toUpperCase()}
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {JOURNEY_STEP_KEYS.map((key, i) => (
                <div key={key} className="flex items-center gap-2 shrink-0">
                  <span
                    className="px-3 py-1.5 rounded-full text-[11px] whitespace-nowrap"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(201,168,76,0.2)',
                      color: 'rgba(245,240,232,0.75)',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {t(`${key}Title`)}
                  </span>
                  {i < JOURNEY_STEP_KEYS.length - 1 && (
                    <span style={{ color: 'rgba(201,168,76,0.4)', fontSize: '10px' }}>→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h1
              className="text-2xl sm:text-4xl font-semibold leading-tight"
              style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}
            >
              {t('chooseTitle')}
            </h1>
            <p
              className="text-sm mt-2 max-w-md mx-auto"
              style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)' }}
            >
              {t('chooseSubtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
            {butlers.map((butler) => (
              <motion.button
                key={butler.gender}
                type="button"
                onClick={() => updateState({ butlerGender: butler.gender })}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="relative flex-1 max-w-sm rounded-2xl p-6 text-left w-full"
                style={{
                  background:
                    selected === butler.gender
                      ? `rgba(${butler.gender === 'male' ? '201,168,76' : '14,138,148'},0.15)`
                      : 'rgba(255,255,255,0.05)',
                  border:
                    selected === butler.gender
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
                  <h3
                    className="text-xl font-semibold"
                    style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}
                  >
                    {butler.name}
                  </h3>
                  <p
                    className="text-[11px] tracking-[2px] mt-1"
                    style={{ fontFamily: 'DM Sans, sans-serif', color: butler.accent }}
                  >
                    {butler.title.toUpperCase()}
                  </p>
                  <p
                    className="text-sm mt-3 leading-relaxed"
                    style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)' }}
                  >
                    {butler.bio}
                  </p>
                </div>

                {selected === butler.gender && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: butler.accent }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="#060f1e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {!selected && (
            <p className="text-center text-xs" style={{ color: 'rgba(245,240,232,0.4)' }}>
              {t('selectButlerHint')}
            </p>
          )}

          {ctaButton('hidden sm:block px-12 py-4 rounded-full')}
        </motion.div>
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 z-50 sm:hidden px-4 pt-3"
        style={{
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
          background: 'linear-gradient(to top, rgba(10,22,40,0.98) 70%, rgba(10,22,40,0))',
          backdropFilter: 'blur(12px)',
        }}
      >
        {ctaButton('w-full py-4 rounded-full')}
      </div>
    </div>
  );
}
