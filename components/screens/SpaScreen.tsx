'use client';

import { useTranslations } from 'next-intl';
import { useJourney } from '@/context/JourneyContext';
import { VipOfferCard } from '@/components/cards/VipOfferCard';
import { ServiceListSection } from '@/components/feedback/ServiceListSection';
import { ServiceSceneLayout } from '@/components/layout/ServiceSceneLayout';
import { VIPUpgradeModal } from '@/components/modals/VIPUpgradeModal';
import { useServiceSelection } from '@/utils/useServiceSelection';
import { useVip } from '@/utils/useVip';

const TREATMENTS = [
  { id: 'balinese', name: 'Royal Balinese Massage', description: '90 min · warm coconut oil, ylang-ylang', emoji: '🌺', tag: 'Best Seller' },
  { id: 'crystal', name: 'Crystal Healing Ritual', description: '75 min · chakra alignment & sound healing', emoji: '💎', tag: 'Exclusive' },
  { id: 'hammam', name: 'Ocean Hammam Experience', description: '60 min · sea salt scrub & rhassoul clay', emoji: '🫧' },
];

export function SpaScreen() {
  const t = useTranslations('spa');
  const tv = useTranslations('vip');
  const { state } = useJourney();
  const { modalItem, open, openVip, onVipSuccess, closeVip } = useVip();
  const { selected, confirmed, select } = useServiceSelection();

  return (
    <>
      <ServiceSceneLayout
        title={t('title')}
        titleClassName="mb-4"
        backgroundImage="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&h=1080&fit=crop&auto=format&q=85"
        imageGradient="linear-gradient(180deg, rgba(6,15,30,0.5) 0%, rgba(6,15,30,0.95) 100%)"
      >
        <VipOfferCard
          emoji="👑"
          title={tv('spaPremium')}
          price={tv('price')}
          onClick={() => openVip('spa-premium')}
        />
        <ServiceListSection
          items={TREATMENTS}
          selected={selected}
          onSelect={select}
          confirmed={confirmed}
          actionLabel={t('book')}
          doneLabel={t('booked')}
          confirmTitle={t('bookedTitle')}
          confirmMessage={t('bookedMessage')}
        />
      </ServiceSceneLayout>
      <VIPUpgradeModal open={open} item={modalItem} sessionId={state.sessionId} onClose={closeVip} onSuccess={onVipSuccess} />
    </>
  );
}
