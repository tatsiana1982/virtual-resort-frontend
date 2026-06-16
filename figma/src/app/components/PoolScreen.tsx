import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Camera, Sun, Moon, Upload } from 'lucide-react';
import { ScreenProps } from './types';

const POOL_ACTIVITIES = [
  { id: 'sunset-cocktail', name: 'Sunset Cocktail Tasting', description: '5 signature cocktails curated for the golden hour', price: 85, emoji: '🍹' },
  { id: 'float-session', name: 'Private Float Session', description: '60-min private time in the heated crystal pool', price: 120, emoji: '🌊' },
  { id: 'pool-cabana', name: 'Luxury Pool Cabana', description: 'Private daybed, butler service, and chilled towels', price: 195, emoji: '🏖️' },
];

export function PoolScreen({ state, onNavigate, onUpdateState, onAddPurchase }: ScreenProps) {
  const [sunsetMode, setSunsetMode] = useState(false);
  const [photo, setPhoto] = useState<string | null>(state.userPhoto);
  const [aiGenerated, setAiGenerated] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [addedActivities, setAddedActivities] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      setPhoto(url);
      onUpdateState({ userPhoto: url });
      generateAiImage(url);
    };
    reader.readAsDataURL(file);
  };

  const generateAiImage = (photoUrl: string) => {
    setGenerating(true);
    setTimeout(() => {
      setAiGenerated('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop&auto=format');
      setGenerating(false);
    }, 3000);
  };

  const handleAddActivity = (activity: typeof POOL_ACTIVITIES[0]) => {
    if (addedActivities.has(activity.id)) return;
    setAddedActivities(prev => new Set([...prev, activity.id]));
    onAddPurchase({ id: `pool-${activity.id}`, name: activity.name, price: activity.price, category: 'Pool', emoji: activity.emoji });
  };

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      <div className="absolute inset-0">
        <motion.img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl infinity pool"
          className="w-full h-full object-cover"
          animate={{ filter: sunsetMode ? 'sepia(0.5) saturate(1.5) hue-rotate(-10deg) brightness(0.85)' : 'none' }}
          transition={{ duration: 2 }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: sunsetMode
              ? 'linear-gradient(180deg, rgba(40,10,0,0.4) 0%, rgba(80,30,0,0.3) 50%, rgba(6,15,30,0.85) 100%)'
              : 'linear-gradient(180deg, rgba(6,15,30,0.3) 0%, rgba(6,15,30,0.2) 50%, rgba(6,15,30,0.85) 100%)'
          }}
          transition={{ duration: 2 }}
        />
      </div>

      <div className="relative z-10 min-h-full flex flex-col px-4 pt-8 pb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('resort-hub')}
              className="flex items-center gap-2 px-4 py-2 rounded-full flex-shrink-0"
              style={{ background: 'rgba(6,15,30,0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
            >
              <ArrowLeft size={14} />
            </button>
            <div>
              <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>Infinity Pool</h1>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '12px' }}>Where the ocean meets the sky</p>
            </div>
          </div>

          {/* Sunset mode toggle */}
          <motion.button
            onClick={() => setSunsetMode(m => !m)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: sunsetMode ? 'rgba(200,80,20,0.25)' : 'rgba(6,15,30,0.6)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${sunsetMode ? 'rgba(220,100,30,0.5)' : 'rgba(201,168,76,0.2)'}`,
              color: sunsetMode ? '#ffa060' : '#C9A84C',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            {sunsetMode ? <Moon size={14} /> : <Sun size={14} />}
            {sunsetMode ? 'Sunset' : 'Day Mode'}
          </motion.button>
        </div>

        <div className="max-w-lg mx-auto w-full flex flex-col gap-5 mt-auto">
          {/* Photo upload / AI generation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.25)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '11px', letterSpacing: '2px', marginBottom: '14px' }}>
              📸 YOUR POOL MOMENT
            </p>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />

            {aiGenerated ? (
              <div>
                <div className="relative rounded-xl overflow-hidden mb-3" style={{ aspectRatio: '16/9' }}>
                  <img src={aiGenerated} alt="AI generated pool moment" className="w-full h-full object-cover" />
                  {photo && (
                    <div className="absolute bottom-3 right-3 w-16 h-16 rounded-full overflow-hidden border-2" style={{ borderColor: '#C9A84C' }}>
                      <img src={photo} alt="You" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full" style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,168,76,0.3)' }}>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '10px', letterSpacing: '1px' }}>✨ AI GENERATED</p>
                  </div>
                </div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.6)', fontSize: '12px', textAlign: 'center', lineHeight: 1.5 }}>
                  Your infinity pool memory has been created! It will be included in your resort album.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full mt-3 py-2 rounded-xl flex items-center justify-center gap-2"
                  style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', cursor: 'pointer' }}
                >
                  <Camera size={14} /> Retake Photo
                </button>
              </div>
            ) : generating ? (
              <div className="text-center py-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-10 h-10 border-2 rounded-full mx-auto mb-3"
                  style={{ borderColor: 'rgba(201,168,76,0.3)', borderTopColor: '#C9A84C' }}
                />
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px' }}>Placing you into paradise...</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px', marginTop: '4px' }}>Our AI is crafting your pool moment</p>
              </div>
            ) : (
              <div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-8 rounded-xl flex flex-col items-center gap-3"
                  style={{
                    background: 'rgba(201,168,76,0.06)',
                    border: '2px dashed rgba(201,168,76,0.25)',
                    color: '#C9A84C',
                    cursor: 'pointer',
                  }}
                >
                  <Camera size={32} color="rgba(201,168,76,0.6)" />
                  <div className="text-center">
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 500 }}>Take a Photo Here</p>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '12px', marginTop: '4px' }}>Upload your photo and our AI will place you at the edge of infinity</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)' }}>
                    <Upload size={14} color="#060f1e" />
                    <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#060f1e', fontSize: '12px', fontWeight: 600 }}>UPLOAD PHOTO</span>
                  </div>
                </button>
              </div>
            )}
          </motion.div>

          {/* Pool activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.25)' }}
          >
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '11px', letterSpacing: '2px', marginBottom: '14px' }}>POOL EXPERIENCES</p>
            <div className="flex flex-col gap-3">
              {POOL_ACTIVITIES.map(activity => (
                <motion.button
                  key={activity.id}
                  onClick={() => handleAddActivity(activity)}
                  whileHover={!addedActivities.has(activity.id) ? { scale: 1.01 } : {}}
                  className="flex items-center gap-3 p-3 rounded-xl text-left"
                  style={{
                    background: addedActivities.has(activity.id) ? 'rgba(201,168,76,0.12)' : 'rgba(245,240,232,0.04)',
                    border: addedActivities.has(activity.id) ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(245,240,232,0.08)',
                    cursor: addedActivities.has(activity.id) ? 'default' : 'pointer',
                  }}
                >
                  <span className="text-2xl">{activity.emoji}</span>
                  <div className="flex-1">
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#F5F0E8', fontSize: '13px', fontWeight: 500 }}>{activity.name}</p>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.45)', fontSize: '11px', marginTop: '2px' }}>{activity.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '14px', fontWeight: 600 }}>${activity.price}</p>
                    {addedActivities.has(activity.id) && <p style={{ color: '#C9A84C', fontSize: '10px' }}>✓ Added</p>}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
