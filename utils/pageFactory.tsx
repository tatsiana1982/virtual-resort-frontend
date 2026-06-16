import { JourneyShell } from '@/components/layout/JourneyShell';
import { ScreenId } from '@/utils/types';
import { ComponentType } from 'react';

export function createJourneyPage(screen: ScreenId, Screen: ComponentType) {
  return function JourneyPage() {
    return (
      <JourneyShell screen={screen}>
        <Screen />
      </JourneyShell>
    );
  };
}
