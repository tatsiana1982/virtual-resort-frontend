import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Camera } from 'lucide-react';
import { ScreenProps } from './types';

const TRANSFERS = [
  { id: 'luxury-car', name: 'Rolls-Royce Cullinan', description: 'Chauffeured arrival in supreme comfort', price: 220, emoji: '🚗' },
  { id: 'speedboat', name: 'Private Speedboat', description: 'Skip across turquoise waters in style', price: 280, emoji: '🚤' },
];

const WELCOMES = [
  { id: 'garland', name: 'Flower Garland Ceremony', description: 'Traditional tropical welcome with fresh orchids', price: 65, emoji: '🌺' },
  { id: 'exclusive', name: 'VIP Elite Welcome', description: 'Private champagne toast, live music, and rose petal path', price: 180, emoji: '🌟' },
];

export function ArrivalScreen({ state, onNavigate, onUpdateState, onAddPurchase }: ScreenProps) {
  const [selectedTransfer, setSelectedTransfer] = useState<string | null>(null);
  const [selectedWelcome, setSelectedWelcome] = useState<string | null>(null);
  const [photo, setPhoto] = useState<string | null>(state.userPhoto);
  const [showPhotoSuccess, setShowPhotoSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';
  const butlerEmoji = state.butlerGender === 'female' ? '🌸' : '🎩';

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      setPhoto(url);
      onUpdateState({ userPhoto: url });
      setShowPhotoSuccess(true);
      setTimeout(() => setShowPhotoSuccess(false), 3000);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectTransfer = (t: typeof TRANSFERS[0]) => {
    if (selectedTransfer === t.id) { setSelectedTransfer(null); return; }
    setSelectedTransfer(t.id);
    onAddPurchase({ id: `transfer-${t.id}`, name: t.name, price: t.price, category: 'Transfer', emoji: t.emoji });
  };

  const handleSelectWelcome = (w: typeof WELCOMES[0]) => {
    if (selectedWelcome === w.id) { setSelectedWelcome(null); return; }
    setSelectedWelcome(w.id);
    onAddPurchase({ id: `welcome-${w.id}`, name: w.name, price: w.price, category: 'Welcome', emoji: w.emoji });
  };

  const handleContinue = () => onNavigate('resort-hub');

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Tropical airport arrival"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,15,30,0.4) 0%, rgba(6,15,30,0.6) 60%, rgba(6,15,30,0.92) 100%)' }} />
      </div>

      <div className="relative z-10 min-h-full flex flex-col items-center justify-end pb-8 px-4 pt-12">
        <div className="w-full max-w-xl">
          {/* Butler greeting */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4 mb-6 p-5 rounded-2xl"
            style={{
              background: 'rgba(6,15,30,0.75)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(201,168,76,0.2)',
            }}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0" style={{
              background: 'linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.1))',
              border: '2px solid rgba(201,168,76,0.4)',
            }}>
              {butlerEmoji}
            </div>
            <div>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '16px', fontWeight: 600 }}>
                Welcome to Azure Pearl, {state.guestName || 'Distinguished Guest'}!
              </p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.65)', fontSize: '13px', marginTop: '4px', lineHeight: 1.5 }}>
                I'm {butlerName}, your personal butler. It is my absolute honour to escort you to paradise. The island awaits.
              </p>
            </div>
          </motion.div>

          {/* Photo upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 p-5 rounded-2xl"
            style={{ background: 'rgba(6,15,30,0.75)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '11px', letterSpacing: '2px', marginBottom: '12px' }}>
              YOUR DIGITAL IDENTITY
            </p>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            <div className="flex items-center gap-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative w-24 h-24 rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer transition-all flex-shrink-0"
                style={{
                  background: photo ? 'transparent' : 'rgba(245,240,232,0.07)',
                  border: photo ? '2px solid #C9A84C' : '2px dashed rgba(201,168,76,0.3)',
                  boxShadow: photo ? '0 0 20px rgba(201,168,76,0.25)' : 'none',
                }}
              >
                {photo ? (
                  <img src={photo} alt="Your photo" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Camera size={24} color="rgba(201,168,76,0.6)" />
                    <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(201,168,76,0.6)', fontSize: '10px' }}>UPLOAD</span>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '15px', fontWeight: 500, marginBottom: '6px' }}>
                  {photo ? 'Photo uploaded!' : 'Upload your photo'}
                </p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', lineHeight: 1.5, marginBottom: '10px' }}>
                  {photo ? 'Your AI-generated resort memories will feature you!' : 'Our AI will place you into your resort experience — infinity pools, sunset dinners, and more.'}
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
                    color: '#060f1e',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <Upload size={12} />
                  {photo ? 'CHANGE PHOTO' : 'UPLOAD PHOTO'}
                </button>
              </div>
            </div>
            {showPhotoSuccess && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '12px', marginTop: '10px' }}
              >
                ✨ Perfect! Your AI resort album is being prepared.
              </motion.p>
            )}
          </motion.div>

          {/* Transfer options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mb-5 p-5 rounded-2xl"
            style={{ background: 'rgba(6,15,30,0.75)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '11px', letterSpacing: '2px', marginBottom: '12px' }}>
              SELECT YOUR TRANSFER
            </p>
            <div className="grid grid-cols-2 gap-3">
              {TRANSFERS.map(t => (
                <motion.button
                  key={t.id}
                  onClick={() => handleSelectTransfer(t)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 rounded-xl text-left transition-all"
                  style={{
                    background: selectedTransfer === t.id ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)',
                    border: selectedTransfer === t.id ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(245,240,232,0.1)',
                  }}
                >
                  <div className="text-2xl mb-2">{t.emoji}</div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '12px', fontWeight: 500 }}>{t.name}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '10px', marginTop: '3px', lineHeight: 1.4 }}>{t.description}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px', fontWeight: 600, marginTop: '6px' }}>+${t.price}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Welcome package */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mb-6 p-5 rounded-2xl"
            style={{ background: 'rgba(6,15,30,0.75)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '11px', letterSpacing: '2px', marginBottom: '12px' }}>
              ARRIVAL EXPERIENCE
            </p>
            <div className="flex flex-col gap-3">
              {WELCOMES.map(w => (
                <motion.button
                  key={w.id}
                  onClick={() => handleSelectWelcome(w)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center gap-3 p-3 rounded-xl text-left"
                  style={{
                    background: selectedWelcome === w.id ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)',
                    border: selectedWelcome === w.id ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(245,240,232,0.1)',
                  }}
                >
                  <span className="text-xl">{w.emoji}</span>
                  <div className="flex-1">
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 500 }}>{w.name}</p>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '11px', marginTop: '2px' }}>{w.description}</p>
                  </div>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px', fontWeight: 600 }}>+${w.price}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.button
            onClick={handleContinue}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C878 50%, #C9A84C 100%)',
              color: '#060f1e',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '2px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 32px rgba(201,168,76,0.4)',
            }}
          >
            ENTER THE RESORT →
          </motion.button>
        </div>
      </div>
    </div>
  );
}
