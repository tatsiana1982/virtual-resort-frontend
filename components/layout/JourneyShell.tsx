'use client';

import { ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { ProgressBar } from './ProgressBar';
import { ButlerAssistant } from '@/components/butler/ButlerAssistant';
import { BackButton } from '@/components/navigation/BackButton';
import { useJourney } from '@/context/JourneyContext';
import { ScreenId } from '@/utils/types';
import { getPreviousScreen } from '@/utils/journey-nav';

export function JourneyShell({ screen, children }: { screen: ScreenId; children: ReactNode }) {
  const { state } = useJourney();
  const locale = useLocale();
  const previousScreen = getPreviousScreen(screen);

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: '#060f1e' }}>
      <ProgressBar currentScreen={screen} />
      {previousScreen && <BackButton href={`/${locale}/${previousScreen}`} />}
      {children}
      <ButlerAssistant currentScreen={screen} butlerGender={state.butlerGender} guestName={state.guestName} />
    </div>
  );
}
