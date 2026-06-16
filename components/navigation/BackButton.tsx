'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

interface BackButtonProps {
  href: string;
  label?: string;
}

export function BackButton({ href, label }: BackButtonProps) {
  const router = useRouter();
  const t = useTranslations('common');

  return (
    <button
      onClick={() => router.push(href)}
      className="fixed top-12 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full text-sm"
      style={{ background: 'rgba(245,240,232,0.06)', color: '#F5F0E8' }}
    >
      <ArrowLeft size={14} />
      {label ?? t('back')}
    </button>
  );
}
