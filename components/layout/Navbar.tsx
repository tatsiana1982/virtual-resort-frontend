'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { ResortLogo } from '@/components/brand/ResortLogo';
import { routing } from '@/i18n/routing';

export function Navbar() {
  const locale = useLocale();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    return segments.join('/') || `/${newLocale}`;
  };

  return (
    <nav
      className="fixed top-10 left-0 right-0 z-20 flex items-center justify-between px-4 py-2"
      style={{ background: 'rgba(6,15,30,0.5)', backdropFilter: 'blur(10px)' }}
    >
      <Link href={`/${locale}/butler-selection`}>
        <ResortLogo width={140} />
      </Link>
      <div className="flex items-center gap-2">
        {routing.locales.map((loc) => (
          <Link
            key={loc}
            href={switchLocale(loc)}
            className="px-3 py-1 rounded-full text-xs font-medium transition-all"
            style={{
              background: locale === loc ? 'rgba(201,168,76,0.25)' : 'rgba(245,240,232,0.06)',
              color: locale === loc ? '#C9A84C' : 'rgba(245,240,232,0.6)',
              border: `1px solid ${locale === loc ? 'rgba(201,168,76,0.4)' : 'rgba(245,240,232,0.1)'}`,
            }}
          >
            {loc.toUpperCase()}
          </Link>
        ))}
      </div>
    </nav>
  );
}
