import { motion } from 'motion/react';
import { ScreenProps, ScreenId } from './types';

const NAV_ITEMS: { id: ScreenId; label: string; emoji: string; description: string; image: string }[] = [
  { id: 'room', label: 'My Suite', emoji: '🛏️', description: 'Your private sanctuary', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
  { id: 'restaurant', label: 'Restaurant', emoji: '🍽️', description: 'Culinary artistry', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop&auto=format' },
  { id: 'fitness', label: 'Fitness', emoji: '💪', description: 'Elevate your body', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop&auto=format' },
  { id: 'spa', label: 'Spa & Wellness', emoji: '🧖', description: 'Restore your soul', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=250&fit=crop&auto=format' },
  { id: 'pool', label: 'Infinity Pool', emoji: '🏊', description: 'Submerge in luxury', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop&auto=format' },
  { id: 'room-service', label: 'Room Service', emoji: '🛎️', description: 'Luxury at your door', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=250&fit=crop&auto=format' },
  { id: 'checkout', label: 'Checkout', emoji: '💎', description: 'Complete your stay', image: 'https://images.unsplash.com/photo-1499336315816-097655dcfbda?w=400&h=250&fit=crop&auto=format' },
];

export function ResortHubScreen({ state, onNavigate }: ScreenProps) {
  const butlerName = state.butlerGender === 'female' ? 'Amélie' : 'Sebastian';
  const timeOfDay = new Date().getHours();
  const greeting = timeOfDay < 12 ? 'Good Morning' : timeOfDay < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Resort entrance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(6,15,30,0.55) 0%, rgba(6,15,30,0.35) 30%, rgba(6,15,30,0.8) 80%, rgba(6,15,30,0.97) 100%)' }} />
      </div>

      <div className="relative z-10 min-h-full flex flex-col px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '11px', letterSpacing: '3px', marginBottom: '8px' }}>
            AZURE PEARL RESORT & SPA
          </p>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: 'clamp(26px, 5vw, 48px)', fontWeight: 600, lineHeight: 1.2, marginBottom: '8px' }}>
            {greeting}, {state.guestName || 'Valued Guest'}
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '14px' }}>
            {state.selectedRoom?.name} · {state.stayDuration} nights · {butlerName} is at your service
          </p>
        </motion.div>

        {/* Floating status strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-6 mb-8 mx-auto px-6 py-3 rounded-full"
          style={{
            background: 'rgba(201,168,76,0.12)',
            border: '1px solid rgba(201,168,76,0.3)',
            backdropFilter: 'blur(10px)',
            maxWidth: '480px',
          }}
        >
          {[
            { label: 'Suite', value: state.selectedRoom?.name?.split(' ')[0] ?? 'N/A' },
            { label: 'Nights', value: `${state.stayDuration}` },
            { label: 'Status', value: '★ VIP' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '10px', letterSpacing: '1px' }}>{item.label}</p>
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '14px', fontWeight: 600 }}>{item.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Navigation grid */}
        <div className="max-w-2xl mx-auto w-full">
          <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px', letterSpacing: '3px', marginBottom: '16px', textAlign: 'center' }}>
            EXPLORE YOUR PARADISE
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`relative overflow-hidden rounded-2xl text-left ${item.id === 'checkout' ? 'col-span-2 md:col-span-1' : ''}`}
                style={{ aspectRatio: item.id === 'checkout' ? '3/1.2' : '4/3' }}
              >
                <img src={item.image} alt={item.label} className="w-full h-full object-cover absolute inset-0" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,15,30,0.9) 0%, rgba(6,15,30,0.2) 60%)' }} />

                {/* Gold border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                  whileHover={{ borderColor: 'rgba(201,168,76,0.6)' }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-lg mb-1">{item.emoji}</p>
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 600, lineHeight: 1.2 }}>{item.label}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '11px', marginTop: '3px' }}>{item.description}</p>
                </div>

                {/* Gold accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5), transparent)' }} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
