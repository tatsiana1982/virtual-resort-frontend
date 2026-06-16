import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Azure Pearl Resort & Spa',
    short_name: 'Azure Pearl',
    description: 'Virtual Resort Guest Journey',
    start_url: '/en/butler-selection',
    display: 'standalone',
    background_color: '#060f1e',
    theme_color: '#060f1e',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
