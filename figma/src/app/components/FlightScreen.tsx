import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenProps } from './types';

interface Upgrade {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
}

const UPGRADES: Upgrade[] = [
  {
    id: 'champagne',
    name: 'VIP Champagne Service',
    description: 'Moët & Chandon Brut Imperial, caviar blinis, and personalised arrival note',
    price: 180,
    emoji: '🥂',
  },
  {
    id: 'priority-arrival',
    name: 'Priority Arrival Suite',
    description: 'Private jet terminal, express customs, and dedicated lounge access',
    price: 350,
    emoji: '✈️',
  },
];

export function FlightScreen({ state, onNavigate, onUpdateState, onAddPurchase }: ScreenProps) {
  const [progress, setProgress] = useState(0);
  const [selectedUpgrades, setSelectedUpgrades] = useState<Set<string>>(new Set());
  const [departed, setDeparted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDeparted(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!departed) return;
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 0.4;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [departed]);

  const toggleUpgrade = (upgrade: Upgrade) => {
    setSelectedUpgrades(prev => {
      const next = new Set(prev);
      if (next.has(upgrade.id)) {
        next.delete(upgrade.id);
      } else {
        next.add(upgrade.id);
        onAddPurchase({ id: `flight-${upgrade.id}`, name: upgrade.name, price: upgrade.price, category: 'Flight', emoji: upgrade.emoji });
      }
      return next;
    });
  };

  const handleContinue = () => {
    onNavigate('arrival');
  };

  const destination = state.selectedRoom?.name ?? 'Paradise';

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col items-center justify-center" style={{ background: 'linear-gradient(180deg, #0a1628 0%, #1a3a5c 40%, #2d6a9f 70%, #4a9fd4 100%)' }}>
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() > 0.8 ? '2px' : '1px',
              height: Math.random() > 0.8 ? '2px' : '1px',
              background: 'white',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 50}%`,
              opacity: Math.random() * 0.8 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Clouds */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: `${30 + i * 12}%`,
            left: '-30%',
            width: `${140 + i * 60}px`,
            height: `${40 + i * 15}px`,
            borderRadius: '100px',
            background: 'rgba(255,255,255,0.08)',
            filter: 'blur(8px)',
          }}
          animate={{ x: ['0%', '160vw'] }}
          transition={{ duration: 10 + i * 4, repeat: Infinity, ease: 'linear', delay: i * 2 }}
        />
      ))}

      {/* Airplane window */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto"
        style={{ width: 'min(360px, 90vw)', marginBottom: '24px' }}
      >
        {/* Outer window frame */}
        <div className="relative" style={{
          borderRadius: '50% 50% 45% 45% / 55% 55% 45% 45%',
          padding: '16px',
          background: 'rgba(15,30,50,0.9)',
          border: '3px solid rgba(100,130,160,0.4)',
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6), 0 20px 60px rgba(0,0,0,0.5)',
        }}>
          {/* Inner window view */}
          <div style={{
            borderRadius: '50% 50% 45% 45% / 55% 55% 45% 45%',
            overflow: 'hidden',
            height: '220px',
            position: 'relative',
            background: 'linear-gradient(180deg, #0a2a50 0%, #1a6faa 40%, #4fb8e8 70%, #7dd4f0 100%)',
          }}>
            {/* Clouds inside window */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  width: `${100 + i * 50}px`,
                  height: `${30 + i * 10}px`,
                  borderRadius: '100px',
                  background: 'rgba(255,255,255,0.7)',
                  filter: 'blur(6px)',
                  top: `${40 + i * 12}%`,
                }}
                animate={{ x: ['-120px', '500px'] }}
                transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 1.5 }}
              />
            ))}
            {/* Airplane wing silhouette */}
            <div className="absolute bottom-0 left-0 right-0 h-16" style={{
              background: 'linear-gradient(to top, rgba(30,30,40,0.9) 0%, transparent 100%)',
            }} />
            <div className="absolute bottom-4 left-0 right-0 h-8" style={{
              background: 'rgba(40,40,50,0.95)',
              clipPath: 'polygon(0 100%, 30% 0%, 70% 0%, 100% 100%)',
            }} />
          </div>

          {/* Window reflection */}
          <div className="absolute inset-0 pointer-events-none" style={{
            borderRadius: '50% 50% 45% 45% / 55% 55% 45% 45%',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
          }} />
        </div>

        {/* Airplane icon */}
        <motion.div
          className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl"
          animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✈️
        </motion.div>
      </motion.div>

      {/* Flight info card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md px-4"
      >
        <div className="rounded-2xl p-6" style={{
          background: 'rgba(6,15,30,0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(201,168,76,0.2)',
        }}>
          {/* Status */}
          <div className="text-center mb-5">
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '11px', letterSpacing: '3px', marginBottom: '6px' }}>
              FLYING TO PARADISE
            </p>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '22px', fontWeight: 600 }}>
              Azure Pearl Resort
            </h2>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px', marginTop: '4px' }}>
              ETA: {Math.max(0, Math.round((100 - progress) * 0.08))}h {Math.round(((100 - progress) * 0.08 % 1) * 60)}m
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-5">
            <div className="flex justify-between mb-2">
              <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px' }}>Departure</span>
              <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '11px' }}>{Math.round(progress)}%</span>
              <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px' }}>Azure Pearl</span>
            </div>
            <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(245,240,232,0.1)' }}>
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C878)' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 text-sm"
                animate={{ left: `${Math.max(0, progress - 2)}%` }}
                transition={{ duration: 0.2 }}
              >
                ✈️
              </motion.div>
            </div>
          </div>

          {/* Upgrades */}
          <div className="mb-5">
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '11px', letterSpacing: '2px', marginBottom: '10px' }}>
              ENHANCE YOUR FLIGHT
            </p>
            <div className="flex flex-col gap-3">
              {UPGRADES.map(upgrade => (
                <motion.button
                  key={upgrade.id}
                  onClick={() => toggleUpgrade(upgrade)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-start gap-3 p-3 rounded-xl text-left transition-all"
                  style={{
                    background: selectedUpgrades.has(upgrade.id) ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)',
                    border: selectedUpgrades.has(upgrade.id) ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(245,240,232,0.08)',
                  }}
                >
                  <span className="text-2xl">{upgrade.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 500 }}>{upgrade.name}</p>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '11px', marginTop: '2px', lineHeight: 1.5 }}>{upgrade.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px', fontWeight: 600 }}>${upgrade.price}</span>
                    {selectedUpgrades.has(upgrade.id) && (
                      <span className="text-xs" style={{ color: '#C9A84C' }}>✓ Added</span>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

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
              boxShadow: '0 8px 32px rgba(201,168,76,0.35)',
            }}
          >
            WE HAVE ARRIVED →
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
