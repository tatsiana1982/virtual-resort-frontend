'use client';

import { ReactNode } from 'react';
import { JourneyShell } from './JourneyShell';
import { ScreenId } from '@/utils/types';

export function ScreenPage({ screen, children }: { screen: ScreenId; children: ReactNode }) {
  return <JourneyShell screen={screen}>{children}</JourneyShell>;
}
