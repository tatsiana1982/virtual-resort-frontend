'use client';

import { useTranslations } from 'next-intl';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { ServiceConfirmation } from '@/components/feedback/ServiceConfirmation';
import { PlaceOrderButton } from '@/components/feedback/PlaceOrderButton';
import { ServiceSceneLayout } from '@/components/layout/ServiceSceneLayout';
import { useServiceCart } from '@/utils/useServiceCart';

const MENU = [
  { id: 'eggs', name: 'Azure Pearl Eggs Benedict', description: 'Poached eggs, wagyu ham, caviar garnish', emoji: '🍳' },
  { id: 'lobster', name: 'Lobster Club Sandwich', description: 'Fresh lobster, avocado, artisan sourdough', emoji: '🥪' },
  { id: 'champagne', name: 'Premium Champagne', description: 'Moët Impérial in crystal flutes', emoji: '🍾' },
];

export function RoomServiceScreen() {
  const t = useTranslations('roomService');
  const { count, ordered, placing, add, has, placeOrder } = useServiceCart();

  return (
    <ServiceSceneLayout title={t('title')}>
      <div className="flex flex-col gap-3">
        {MENU.map((item) => (
          <ServiceCard
            key={item.id}
            name={item.name}
            description={item.description}
            emoji={item.emoji}
            actionLabel={t('add')}
            doneLabel={t('added')}
            isDone={has(item.id)}
            disabled={ordered}
            onAction={() => add(item.id)}
          />
        ))}
      </div>
      {ordered ? (
        <div className="mt-4">
          <ServiceConfirmation title={t('orderPlaced')} message={t('orderMessage')} />
        </div>
      ) : count > 0 ? (
        <PlaceOrderButton label={t('order')} count={count} loading={placing} onClick={placeOrder} />
      ) : null}
    </ServiceSceneLayout>
  );
}
