import { JourneyShell } from '@/components/layout/JourneyShell';
import { ScreenId } from '@/utils/types';
import { ReactNode } from 'react';

export function makePage(screen: ScreenId, Component: () => ReactNode) {
  return function Page() {
    return (
      <JourneyShell screen={screen}>
        <Component />
      </JourneyShell>
    );
  };
}
