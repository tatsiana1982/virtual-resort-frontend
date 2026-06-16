'use client';

import { ReactNode } from 'react';

interface ServiceSceneLayoutProps {
  title: string;
  backgroundImage?: string;
  imageGradient?: string;
  solidBackground?: string;
  titleClassName?: string;
  children: ReactNode;
}

export function ServiceSceneLayout({
  title,
  backgroundImage,
  imageGradient = 'linear-gradient(180deg, rgba(6,15,30,0.6) 0%, rgba(6,15,30,0.95) 100%)',
  solidBackground = '#060f1e',
  titleClassName = 'mb-6',
  children,
}: ServiceSceneLayoutProps) {
  return (
    <div
      className="fixed inset-0 overflow-y-auto"
      style={backgroundImage ? undefined : { background: solidBackground }}
    >
      {backgroundImage && (
        <div className="absolute inset-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: imageGradient }} />
        </div>
      )}
      <div className="relative z-10 min-h-full px-4 pt-20 pb-8 max-w-xl mx-auto">
        <h1
          className={`text-2xl font-semibold ${titleClassName}`}
          style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8' }}
        >
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
