'use client';

import { useTranslations } from 'next-intl';
import { ScreenId } from '@/utils/types';

const JOURNEY_STEPS: ScreenId[] = ['welcome', 'flight', 'arrival', 'resort-hub', 'checkout'];
const HUB_SCREENS: ScreenId[] = ['resort-hub', 'room', 'restaurant', 'fitness', 'spa', 'pool', 'room-service'];

export function ProgressBar({ currentScreen }: { currentScreen: ScreenId }) {
  const t = useTranslations('progress');
  const labels = [t('book'), t('fly'), t('arrive'), t('explore'), t('depart')];

  if (currentScreen === 'butler-selection' || currentScreen === 'goodbye') return null;

  const stepIndex = JOURNEY_STEPS.findIndex((s) => s === currentScreen);
  const effectiveIndex = HUB_SCREENS.includes(currentScreen) ? 3 : Math.max(0, stepIndex);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-center gap-1 px-4 py-2"
      style={{ background: 'rgba(6,15,30,0.6)', backdropFilter: 'blur(10px)' }}
    >
      {JOURNEY_STEPS.map((_, i) => {
        const isActive = i === effectiveIndex;
        const isDone = i < effectiveIndex;
        return (
          <div key={i} className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full transition-all"
              title={labels[i]}
              style={{
                background: isDone ? '#C9A84C' : isActive ? '#E8C878' : 'rgba(245,240,232,0.2)',
                boxShadow: isActive ? '0 0 8px rgba(201,168,76,0.8)' : 'none',
              }}
            />
            {i < JOURNEY_STEPS.length - 1 && (
              <div
                className="h-px transition-all"
                style={{ width: '20px', background: isDone ? '#C9A84C' : 'rgba(245,240,232,0.1)' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
