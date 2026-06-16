'use client';

import { useTranslations } from 'next-intl';
import { ServiceListSection } from '@/components/feedback/ServiceListSection';
import { ServiceSceneLayout } from '@/components/layout/ServiceSceneLayout';
import { useServiceSelection } from '@/utils/useServiceSelection';

const SESSIONS = [
  { id: 'yoga', name: 'Sunrise Yoga', description: 'Beachfront yoga with Sita at dawn', emoji: '🧘' },
  { id: 'hiit', name: 'Lagoon HIIT', description: 'High-intensity training overlooking the ocean', emoji: '💪' },
  { id: 'pilates', name: 'Reformer Pilates', description: 'Core strength and flexibility session', emoji: '🤸' },
];

export function FitnessScreen() {
  const t = useTranslations('fitness');
  const { selected, confirmed, select } = useServiceSelection();

  return (
    <ServiceSceneLayout title={t('title')} solidBackground="linear-gradient(180deg, #060f1e 0%, #0a2830 100%)">
      <ServiceListSection
        items={SESSIONS}
        selected={selected}
        onSelect={select}
        confirmed={confirmed}
        actionLabel={t('book')}
        doneLabel={t('booked')}
        confirmTitle={t('bookedTitle')}
        confirmMessage={t('bookedMessage')}
      />
    </ServiceSceneLayout>
  );
}
