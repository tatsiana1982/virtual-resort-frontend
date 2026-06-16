import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Download, CreditCard } from 'lucide-react';
import { ScreenProps } from './types';

export function CheckoutScreen({ state, onNavigate }: ScreenProps) {
  const [paypalStep, setPaypalStep] = useState<'idle' | 'processing' | 'success'>('idle');
  const [downloadReady, setDownloadReady] = useState(false);

  const roomTotal = (state.selectedRoom?.pricePerNight ?? 0) * state.stayDuration;
  const extrasTotal = state.purchasedItems.reduce((sum, i) => sum + i.price, 0);
  const grandTotal = roomTotal + extrasTotal;

  const groupedItems = state.purchasedItems.reduce<Record<string, typeof state.purchasedItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const handlePaypal = () => {
    setPaypalStep('processing');
    setTimeout(() => {
      setPaypalStep('success');
      setTimeout(() => setDownloadReady(true), 1500);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none', background: 'linear-gradient(180deg, #060f1e 0%, #0a1628 100%)' }}>
      <div className="min-h-full px-4 py-8">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => onNavigate('resort-hub')}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
            >
              <ArrowLeft size={14} />
            </button>
            <div>
              <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '28px', fontWeight: 600 }}>Checkout</h1>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px' }}>Summary of your Azure Pearl experience</p>
            </div>
          </div>

          {/* Guest info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl mb-4"
            style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0" style={{ background: 'rgba(201,168,76,0.2)', border: '2px solid rgba(201,168,76,0.4)' }}>
                {state.userPhoto ? (
                  <img src={state.userPhoto} alt="Guest" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xl">👤</div>
                )}
              </div>
              <div>
                <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '18px', fontWeight: 600 }}>{state.guestName || 'Valued Guest'}</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '12px' }}>★ VIP Guest · Azure Pearl Resort & Spa</p>
              </div>
            </div>
          </motion.div>

          {/* Accommodation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-5 rounded-2xl mb-4"
            style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.08)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '10px', letterSpacing: '2px', marginBottom: '12px' }}>ACCOMMODATION</p>
            {state.selectedRoom && (
              <div className="flex items-center gap-4">
                <img src={state.selectedRoom.image} alt={state.selectedRoom.name} className="w-20 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1">
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 600 }}>{state.selectedRoom.name}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>{state.stayDuration} nights × ${state.selectedRoom.pricePerNight}/night</p>
                </div>
                <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '20px', fontWeight: 600, flex: 'shrink-0' }}>${roomTotal.toLocaleString()}</p>
              </div>
            )}
          </motion.div>

          {/* Extras */}
          {Object.keys(groupedItems).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-5 rounded-2xl mb-4"
              style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.08)' }}
            >
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '10px', letterSpacing: '2px', marginBottom: '14px' }}>EXPERIENCES & EXTRAS</p>
              {Object.entries(groupedItems).map(([category, items]) => (
                <div key={category} className="mb-4 last:mb-0">
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.35)', fontSize: '10px', letterSpacing: '1px', marginBottom: '8px' }}>{category.toUpperCase()}</p>
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(245,240,232,0.05)' }}>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.7)', fontSize: '13px' }}>
                        {item.emoji} {item.name}
                      </span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px', fontWeight: 600, flexShrink: 0 }}>
                        ${item.price}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
              <div className="flex items-center justify-between pt-3 mt-2" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
                <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px' }}>Extras subtotal</span>
                <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '15px', fontWeight: 600 }}>${extrasTotal}</span>
              </div>
            </motion.div>
          )}

          {/* Grand total */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-5 rounded-2xl mb-5"
            style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.06))', border: '1px solid rgba(201,168,76,0.3)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '14px' }}>Accommodation</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.7)', fontSize: '14px' }}>${roomTotal.toLocaleString()}</p>
            </div>
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '14px' }}>Experiences & extras</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.7)', fontSize: '14px' }}>${extrasTotal}</p>
            </div>
            <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(201,168,76,0.2)' }}>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '18px', fontWeight: 600 }}>Total Amount</p>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '30px', fontWeight: 700 }}>${grandTotal.toLocaleString()}</p>
            </div>
          </motion.div>

          {/* Payment */}
          {paypalStep === 'idle' && (
            <motion.button
              onClick={handlePaypal}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full py-5 rounded-2xl flex items-center justify-center gap-3 mb-4"
              style={{
                background: 'linear-gradient(135deg, #003087, #009cde)',
                color: 'white',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '16px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 8px 32px rgba(0,48,135,0.4)',
              }}
            >
              <span style={{ fontSize: '20px' }}>🅿</span>
              Pay with PayPal · ${grandTotal.toLocaleString()}
            </motion.button>
          )}

          {paypalStep === 'processing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full py-5 rounded-2xl flex items-center justify-center gap-3 mb-4"
              style={{ background: 'rgba(0,48,135,0.3)', border: '1px solid rgba(0,156,222,0.3)' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 rounded-full"
                style={{ borderColor: 'rgba(255,255,255,0.2)', borderTopColor: 'white' }}
              />
              <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>Processing payment securely...</span>
            </motion.div>
          )}

          {paypalStep === 'success' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full py-6 rounded-2xl flex flex-col items-center gap-2 mb-4"
              style={{ background: 'rgba(0,160,60,0.15)', border: '1px solid rgba(0,200,80,0.35)' }}
            >
              <div className="text-3xl">✅</div>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '18px', fontWeight: 600 }}>Payment Successful!</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '13px' }}>Thank you, {state.guestName}. Your experience is confirmed.</p>
            </motion.div>
          )}

          {/* Download album */}
          {downloadReady && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-3 mb-4"
            >
              <button
                className="w-full py-4 rounded-2xl flex items-center justify-center gap-3"
                style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}
              >
                <Download size={18} />
                Download Your Resort Album
              </button>
              <button
                onClick={() => onNavigate('goodbye')}
                className="w-full py-4 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 600, border: 'none', cursor: 'pointer', letterSpacing: '1px' }}
              >
                VIEW YOUR FAREWELL LETTER →
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
