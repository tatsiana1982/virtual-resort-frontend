import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Zap } from 'lucide-react';
import { ScreenProps } from './types';

const ACTIVITIES = [
  { id: 'yoga', name: 'Sunrise Yoga', time: '06:00 AM', duration: '60 min', instructor: 'Sita', level: 'All levels', emoji: '🧘', description: 'Greet the dawn with a meditative flow on the sunrise deck overlooking the lagoon.' },
  { id: 'personal-training', name: 'Personal Training', time: 'Flexible', duration: '45 min', instructor: 'Marcus', level: 'Tailored', emoji: '💪', description: 'One-on-one session tailored to your goals with our certified elite trainer.', price: 120 },
  { id: 'beach-run', name: 'Guided Beach Run', time: '07:00 AM', duration: '45 min', instructor: 'Priya', level: 'Moderate', emoji: '🏃', description: 'A guided barefoot run along 3km of pristine white sand shoreline.' },
  { id: 'aqua', name: 'Aqua Aerobics', time: '09:00 AM', duration: '45 min', instructor: 'Leo', level: 'Easy', emoji: '🏊', description: 'Refreshing low-impact water workout in our temperature-controlled lagoon pool.' },
  { id: 'meditation', name: 'Forest Meditation', time: '05:00 PM', duration: '30 min', instructor: 'Ayu', level: 'Beginner', emoji: '🌿', description: 'Guided mindfulness session in our tropical garden sanctuary with essential oils.' },
  { id: 'hiit', name: 'Sunset HIIT', time: '05:30 PM', duration: '40 min', instructor: 'Carlos', level: 'Intense', emoji: '🔥', description: 'High-intensity interval training on the beach terrace as the sun meets the horizon.' },
];

export function FitnessScreen({ state, onNavigate, onAddPurchase }: ScreenProps) {
  const [booked, setBooked] = useState<Set<string>>(new Set());
  const [started, setStarted] = useState<string | null>(null);

  const handleBook = (activity: typeof ACTIVITIES[0]) => {
    if (booked.has(activity.id)) { setStarted(activity.id); return; }
    setBooked(prev => new Set([...prev, activity.id]));
    if (activity.price) {
      onAddPurchase({ id: `fitness-${activity.id}`, name: activity.name, price: activity.price, category: 'Fitness', emoji: activity.emoji });
    }
    setStarted(activity.id);
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Fitness Center"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,15,30,0.85)' }} />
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
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600 }}>Vitality Centre</h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>Fitness, yoga & wellness experiences</p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="px-5 mb-5 flex-shrink-0">
          <div className="flex gap-4 p-4 rounded-2xl" style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}>
            {[
              { label: 'Activities', value: '6' },
              { label: 'Instructors', value: '6' },
              { label: 'Booked', value: `${booked.size}` },
            ].map((s, i) => (
              <div key={i} className="flex-1 text-center">
                <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '22px', fontWeight: 600 }}>{s.value}</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '11px' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Activity list */}
        <div className="flex-1 overflow-y-auto px-5 pb-8" style={{ scrollbarWidth: 'none' }}>
          <div className="flex flex-col gap-4">
            {ACTIVITIES.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl p-5"
                style={{
                  background: booked.has(activity.id) ? 'rgba(201,168,76,0.08)' : 'rgba(245,240,232,0.04)',
                  border: booked.has(activity.id) ? '1px solid rgba(201,168,76,0.35)' : '1px solid rgba(245,240,232,0.07)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'rgba(201,168,76,0.1)' }}>
                    {activity.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '17px', fontWeight: 600 }}>{activity.name}</h3>
                      {activity.price && (
                        <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '10px' }}>
                          Premium · ${activity.price}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '12px' }}>⏰ {activity.time}</span>
                      <span style={{ color: 'rgba(245,240,232,0.3)', fontSize: '10px' }}>·</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>{activity.duration}</span>
                      <span style={{ color: 'rgba(245,240,232,0.3)', fontSize: '10px' }}>·</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>{activity.level}</span>
                    </div>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', lineHeight: 1.5 }}>{activity.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: '1px solid rgba(245,240,232,0.06)' }}>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '12px' }}>
                    with {activity.instructor}
                  </span>
                  <motion.button
                    onClick={() => handleBook(activity)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-5 py-2 rounded-full"
                    style={{
                      background: booked.has(activity.id)
                        ? 'linear-gradient(135deg, #C9A84C, #E8C878)'
                        : 'rgba(201,168,76,0.1)',
                      border: '1px solid rgba(201,168,76,0.3)',
                      color: booked.has(activity.id) ? '#060f1e' : '#C9A84C',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '12px',
                      fontWeight: 600,
                      letterSpacing: '1px',
                      cursor: 'pointer',
                    }}
                  >
                    <Zap size={12} />
                    {booked.has(activity.id) ? 'START SESSION' : 'BOOK NOW'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Started session overlay */}
      {started && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(6,15,30,0.92)', backdropFilter: 'blur(20px)' }}
          onClick={() => setStarted(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center p-8 rounded-3xl max-w-sm mx-4"
            style={{ background: 'rgba(10,22,40,0.9)', border: '1px solid rgba(201,168,76,0.3)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="text-6xl mb-4">{ACTIVITIES.find(a => a.id === started)?.emoji}</div>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>
              Session Active!
            </h3>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '14px', marginBottom: '20px', lineHeight: 1.6 }}>
              Your {ACTIVITIES.find(a => a.id === started)?.name} session has begun. Enjoy your wellness experience!
            </p>
            <button
              onClick={() => setStarted(null)}
              className="px-8 py-3 rounded-full"
              style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '1px', border: 'none', cursor: 'pointer' }}
            >
              CLOSE
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
