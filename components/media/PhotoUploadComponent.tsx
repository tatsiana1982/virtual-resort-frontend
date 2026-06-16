'use client';

import { useRef } from 'react';
import { Upload, Camera } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface PhotoUploadComponentProps {
  onUpload: (file: File, previewUrl: string) => void;
  currentPhoto?: string | null;
}

export function PhotoUploadComponent({ onUpload, currentPhoto }: PhotoUploadComponentProps) {
  const t = useTranslations('common');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onUpload(file, ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={() => inputRef.current?.click()}
        className="relative w-28 h-28 rounded-full overflow-hidden flex items-center justify-center"
        style={{ border: '2px dashed rgba(201,168,76,0.4)', background: 'rgba(201,168,76,0.08)' }}
      >
        {currentPhoto ? (
          <img src={currentPhoto} alt="Guest" className="w-full h-full object-cover" />
        ) : (
          <Camera size={28} color="#C9A84C" />
        )}
      </button>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />
      <button
        onClick={() => inputRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-xs"
        style={{ background: 'rgba(201,168,76,0.15)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.3)' }}
      >
        <Upload size={14} />
        {t('uploadPhoto')}
      </button>
    </div>
  );
}
