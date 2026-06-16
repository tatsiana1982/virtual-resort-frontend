import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ScreenProps } from './types';

const TREATMENTS = [
  {
    id: 'balinese',
    name: 'Royal Balinese Massage',
    duration: '90 min',
    price: 185,
    description: 'Ancient Balinese techniques using warm coconut oil infused with ylang-ylang and frangipani, releasing deep tension from body and mind.',
    emoji: '🌺',
    tag: 'Best Seller',
  },
  {
    id: 'crystal',
    name: 'Crystal Healing Ritual',
    duration: '75 min',
    price: 220,
    description: 'Rare crystals placed on chakra points, combined with sound healing and guided breathwork to restore energetic balance.',
    emoji: '💎',
    tag: 'Exclusive',
  },
  {
    id: 'couples',
    name: 'Couples Sanctuary',
    duration: '120 min',
    price: 450,
    description: 'A shared journey for two — champagne foot bath, full body synchronised massage, and private relaxation lounge.',
    emoji: '💕',
    tag: 'For Two',
  },
  {
    id: 'hot-stone',
    name: 'Volcanic Hot Stone Massage',
    duration: '80 min',
    price: 195,
    description: 'Smooth obsidian stones heated to the perfect temperature melt away tension while deep tissue techniques restore alignment.',
    emoji: '🪨',
  },
  {
    id: 'beauty',
    name: 'Azure Pearl Beauty Ritual',
    duration: '150 min',
    price: 380,
    description: 'A comprehensive beauty journey: 24k gold facial, scalp ritual, manicure, pedicure, and blowdry using La Mer and Sisley.',
    emoji: '✨',
    tag: 'Premium',
  },
  {
    id: 'hammam',
    name: 'Ocean Hammam Experience',
    duration: '60 min',
    price: 160,
    description: 'Traditional hammam steam ritual using sea salt scrub, rhassoul clay mask, and cool ocean mist finish.',
    emoji: '🫧',
  },
];

const PREMIUM_PACKAGE = {
  name: 'The Azure Pearl Signature Package',
  description: 'The ultimate full-day spa journey: Balinese massage + Crystal healing + Beauty ritual + Private hammam + Lunch in the spa café + Resort spa credit',
  originalPrice: 940,
  price: 720,
  duration: 'Full Day',
  emoji: '👑',
};

export function SpaScreen({ state, onNavigate, onAddPurchase }: ScreenProps) {
  const [booked, setBooked] = useState<Set<string>>(new Set());
  const [premiumBooked, setPremiumBooked] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<typeof TREATMENTS[0] | null>(null);

  const bookTreatment = (treatment: typeof TREATMENTS[0]) => {
    if (booked.has(treatment.id)) return;
    setBooked(prev => new Set([...prev, treatment.id]));
    onAddPurchase({ id: `spa-${treatment.id}`, name: treatment.name, price: treatment.price, category: 'Spa', emoji: treatment.emoji });
    setSelectedTreatment(null);
  };

  const bookPremium = () => {
    if (premiumBooked) return;
    setPremiumBooked(true);
    onAddPurchase({ id: 'spa-premium', name: PREMIUM_PACKAGE.name, price: PREMIUM_PACKAGE.price, category: 'Spa Premium', emoji: PREMIUM_PACKAGE.emoji });
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Spa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,15,30,0.88)' }} />
      </div>

      <div className="relative z-10 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-4 px-5 pt-8 pb-5 flex-shrink-0">
          <button
            onClick={() => onNavigate('resort-hub')}
            className="flex items-center gap-2 px-4 py-2 rounded-full flex-shrink-0"
            style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
          >
            <ArrowLeft size={14} />
          </button>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600 }}>Aqua Sanctum Spa</h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>Restore · Rejuvenate · Transcend</p>
          </div>
        </div>

        {/* Premium package */}
        <div className="px-5 mb-5 flex-shrink-0">
          <motion.button
            onClick={bookPremium}
            whileHover={!premiumBooked ? { scale: 1.01 } : {}}
            className="w-full p-5 rounded-2xl text-left"
            style={{
              background: premiumBooked
                ? 'rgba(201,168,76,0.15)'
                : 'linear-gradient(135deg, rgba(201,168,76,0.14), rgba(14,138,148,0.08))',
              border: `1px solid rgba(201,168,76,${premiumBooked ? '0.5' : '0.35'})`,
              cursor: premiumBooked ? 'default' : 'pointer',
            }}
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{PREMIUM_PACKAGE.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '17px', fontWeight: 600 }}>{PREMIUM_PACKAGE.name}</p>
                </div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '12px', lineHeight: 1.5, marginBottom: '10px' }}>{PREMIUM_PACKAGE.description}</p>
                <div className="flex items-center gap-3">
                  <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.35)', fontSize: '14px', textDecoration: 'line-through' }}>${PREMIUM_PACKAGE.originalPrice}</span>
                  <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '22px', fontWeight: 600 }}>${PREMIUM_PACKAGE.price}</span>
                  <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(201,168,76,0.2)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fontWeight: 600 }}>
                    SAVE ${PREMIUM_PACKAGE.originalPrice - PREMIUM_PACKAGE.price}
                  </span>
                  {premiumBooked && <span style={{ color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '12px' }}>✓ Booked</span>}
                </div>
              </div>
            </div>
          </motion.button>
        </div>

        {/* Treatment grid */}
        <div className="flex-1 overflow-y-auto px-5 pb-8" style={{ scrollbarWidth: 'none' }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px', letterSpacing: '2px', marginBottom: '14px' }}>INDIVIDUAL TREATMENTS</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TREATMENTS.map((treatment, i) => (
              <motion.button
                key={treatment.id}
                onClick={() => setSelectedTreatment(treatment)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-2xl text-left relative"
                style={{
                  background: booked.has(treatment.id) ? 'rgba(201,168,76,0.1)' : 'rgba(245,240,232,0.04)',
                  border: booked.has(treatment.id) ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(245,240,232,0.08)',
                }}
              >
                {treatment.tag && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full" style={{
                    background: 'rgba(201,168,76,0.15)',
                    border: '1px solid rgba(201,168,76,0.3)',
                    color: '#C9A84C',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '9px',
                    letterSpacing: '1px',
                  }}>{treatment.tag}</span>
                )}
                <div className="text-3xl mb-3">{treatment.emoji}</div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>{treatment.name}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', lineHeight: 1.5, marginBottom: '12px' }}>{treatment.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '18px', fontWeight: 600 }}>${treatment.price}</p>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px' }}>{treatment.duration}</p>
                  </div>
                  {booked.has(treatment.id) ? (
                    <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '12px' }}>✓ Booked</span>
                  ) : (
                    <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.35)', fontSize: '11px' }}>Tap to book →</span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Treatment detail modal */}
      <AnimatePresence>
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4"
            style={{ background: 'rgba(6,15,30,0.85)', backdropFilter: 'blur(10px)' }}
            onClick={() => setSelectedTreatment(null)}
          >
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              className="w-full max-w-md rounded-3xl p-6"
              style={{ background: '#0d1f38', border: '1px solid rgba(201,168,76,0.3)' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="text-4xl mb-4 text-center">{selectedTreatment.emoji}</div>
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '22px', fontWeight: 600, marginBottom: '6px', textAlign: 'center' }}>{selectedTreatment.name}</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '13px', lineHeight: 1.6, marginBottom: '20px', textAlign: 'center' }}>{selectedTreatment.description}</p>
              <div className="flex items-center justify-between mb-5 px-4 py-3 rounded-xl" style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)' }}>
                <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px' }}>⏱ {selectedTreatment.duration}</span>
                <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '24px', fontWeight: 600 }}>${selectedTreatment.price}</span>
              </div>
              <button
                onClick={() => bookTreatment(selectedTreatment)}
                className="w-full py-4 rounded-full"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '2px', border: 'none', cursor: 'pointer' }}
              >
                BOOK THIS TREATMENT
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
