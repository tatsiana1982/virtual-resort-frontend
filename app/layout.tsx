import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Azure Pearl Resort & Spa',
  description: 'Virtual Resort Guest Journey',
  applicationName: 'Azure Pearl Resort',
  appleWebApp: {
    capable: true,
    title: 'Azure Pearl Resort',
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  themeColor: '#060f1e',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
