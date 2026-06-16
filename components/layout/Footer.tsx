'use client';

import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-10 py-2 text-center pointer-events-none"
      style={{ background: 'linear-gradient(transparent, rgba(6,15,30,0.8))' }}
    >
      <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.35)', fontSize: '10px', letterSpacing: '1px' }}>
        {t('tagline')}
      </p>
    </footer>
  );
}
