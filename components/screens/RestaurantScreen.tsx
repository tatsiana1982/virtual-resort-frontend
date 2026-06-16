'use client';

import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { VipOfferCard } from '@/components/cards/VipOfferCard';
import { ServiceListSection } from '@/components/feedback/ServiceListSection';
import { ServiceSceneLayout } from '@/components/layout/ServiceSceneLayout';
import { VIPUpgradeModal } from '@/components/modals/VIPUpgradeModal';
import { useServiceSelection } from '@/utils/useServiceSelection';
import { useVip } from '@/utils/useVip';

const MENU = [
  { id: 'lobster', name: 'Whole Grilled Lobster', description: 'Maine lobster, herb butter, saffron risotto', emoji: '🦞', tag: "Chef's Signature" },
  { id: 'wagyu', name: 'Wagyu Tenderloin', description: 'Australian A5, bone marrow butter, truffle purée', emoji: '🥩', tag: 'Premium' },
  { id: 'risotto', name: 'Black Truffle Risotto', description: 'Arborio, fresh black truffle, parmigiano', emoji: '🍄', tag: 'Vegetarian' },
];

export function RestaurantScreen() {
  const t = useTranslations('restaurant');
  const tv = useTranslations('vip');
  const { state } = useJourney();
  const { modalItem, open, openVip, onVipSuccess, closeVip } = useVip();
  const { selected, confirmed, select } = useServiceSelection();

  return (
    <>
      <ServiceSceneLayout
        title={t('title')}
        backgroundImage="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&auto=format&q=85"
      >
        <VipOfferCard
          emoji="🍽️"
          title={tv('premiumDinner')}
          price={tv('price')}
          onClick={() => openVip('premium-dinner')}
        />
        <ServiceListSection
          items={MENU}
          selected={selected}
          onSelect={select}
          confirmed={confirmed}
          actionLabel={t('order')}
          doneLabel={t('ordered')}
          confirmTitle={t('orderPlaced')}
          confirmMessage={t('orderMessage')}
        />
      </ServiceSceneLayout>
      <VIPUpgradeModal open={open} item={modalItem} sessionId={state.sessionId} onClose={closeVip} onSuccess={onVipSuccess} />
    </>
  );
}
