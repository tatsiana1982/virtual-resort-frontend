'use client';

import { ServiceCard } from '@/components/cards/ServiceCard';
import { ServiceConfirmation } from '@/components/feedback/ServiceConfirmation';

export interface ServiceListItem {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tag?: string;
}

interface ServiceListSectionProps {
  items: ServiceListItem[];
  selected: Set<string>;
  onSelect: (id: string) => void;
  confirmed: boolean;
  actionLabel: string;
  doneLabel: string;
  confirmTitle: string;
  confirmMessage: string;
}

export function ServiceListSection({
  items,
  selected,
  onSelect,
  confirmed,
  actionLabel,
  doneLabel,
  confirmTitle,
  confirmMessage,
}: ServiceListSectionProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <ServiceCard
            key={item.id}
            name={item.name}
            description={item.description}
            emoji={item.emoji}
            tag={item.tag}
            actionLabel={actionLabel}
            doneLabel={doneLabel}
            isDone={selected.has(item.id)}
            onAction={() => onSelect(item.id)}
          />
        ))}
      </div>
      {confirmed && (
        <div className="mt-4">
          <ServiceConfirmation title={confirmTitle} message={confirmMessage} />
        </div>
      )}
    </>
  );
}
