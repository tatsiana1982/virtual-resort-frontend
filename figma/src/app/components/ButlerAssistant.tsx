import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send } from 'lucide-react';
import { ScreenId } from './types';

interface Message {
  from: 'butler' | 'guest';
  text: string;
}

const CONTEXTUAL_GREETINGS: Record<ScreenId, string> = {
  'butler-selection': 'I am honoured to serve you. Please select your preferred butler to begin.',
  'welcome': 'Welcome! I can help you choose the perfect suite. The Penthouse Haven has been our most popular choice this season.',
  'flight': 'Your flight is going beautifully! May I suggest the VIP Champagne service? It makes the journey even more delightful.',
  'arrival': 'We have arrived at paradise! Shall I arrange your transfer and welcome package?',
  'resort-hub': 'The resort is entirely at your disposal. What would you like to explore first?',
  'room': 'Each suite is a masterpiece. Would you like me to describe any in more detail?',
  'restaurant': 'Tonight, I highly recommend the Wagyu Tenderloin or the Whole Grilled Lobster — both are exceptional.',
  'fitness': 'Our sunrise yoga with Sita is truly transformative. Shall I book a session for you?',
  'spa': 'The Crystal Healing Ritual is truly unlike anything else. Many guests describe it as life-changing.',
  'pool': 'The infinity pool at sunset is magical. Don\'t miss our Sunset Cocktail Tasting — a perfect pairing!',
  'room-service': 'I can have anything delivered to your suite within 25 minutes. The Lobster Club is divine.',
  'checkout': 'I hope your stay has been exceptional. Allow me to ensure everything is in perfect order for your departure.',
  'goodbye': 'It has been an absolute privilege. We hope to welcome you back to Azure Pearl very soon.',
};

const SUGGESTIONS: Record<string, string[]> = {
  room: [
    'I recommend the Overwater Bungalow for the most authentic experience.',
    'If you enjoy elevation, the Penthouse Haven has unmatched views.',
    'The Garden Sanctuary is perfect if you seek natural tranquillity.',
  ],
  spa: [
    'The Royal Balinese Massage is our signature treatment.',
    'Many guests find the Crystal Healing Ritual transformative.',
    'The Couples Sanctuary is wonderful for a special occasion.',
  ],
  restaurant: [
    'For a special evening, the VIP Starlight Dinner is unforgettable.',
    'The Chef\'s daily tasting menu is exceptional this week.',
    'I can arrange a private table on the beach if you prefer.',
  ],
  default: [
    'Is there anything I can help you with?',
    'Allow me to make your stay even more exceptional.',
    'Your comfort is my highest priority.',
  ],
};

interface ButlerAssistantProps {
  currentScreen: ScreenId;
  butlerGender: 'male' | 'female' | null;
  guestName: string;
}

export function ButlerAssistant({ currentScreen, butlerGender, guestName }: ButlerAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: 'butler', text: CONTEXTUAL_GREETINGS[currentScreen] }
  ]);
  const [input, setInput] = useState('');
  const [isPulsing, setIsPulsing] = useState(true);

  const butlerName = butlerGender === 'female' ? 'Amélie' : 'Sebastian';
  const butlerEmoji = butlerGender === 'female' ? '🌸' : '🎩';

  const getSuggestion = () => {
    const screenSuggestions = SUGGESTIONS[currentScreen] ?? SUGGESTIONS.default;
    return screenSuggestions[Math.floor(Math.random() * screenSuggestions.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { from: 'guest', text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const reply: Message = { from: 'butler', text: getSuggestion() };
      setMessages(prev => [...prev, reply]);
    }, 1200);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsPulsing(false);
    setMessages([{ from: 'butler', text: CONTEXTUAL_GREETINGS[currentScreen] }]);
  };

  if (currentScreen === 'butler-selection') return null;

  return (
    <>
      {/* Floating butler button */}
      <motion.button
        onClick={handleOpen}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
          boxShadow: '0 8px 32px rgba(201,168,76,0.5)',
        }}
      >
        <span className="text-xl">{butlerEmoji}</span>
        {isPulsing && (
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ background: 'rgba(201,168,76,0.4)' }}
          />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: '#0d1f38',
              border: '1px solid rgba(201,168,76,0.3)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
              maxHeight: '480px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Chat header */}
            <div className="flex items-center justify-between p-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(201,168,76,0.15)', background: 'rgba(201,168,76,0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.1))', border: '1px solid rgba(201,168,76,0.4)' }}>
                  {butlerEmoji}
                </div>
                <div>
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '15px', fontWeight: 600 }}>{butlerName}</p>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px' }}>Your personal butler</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ color: 'rgba(245,240,232,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ scrollbarWidth: 'none' }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.from === 'guest' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className="max-w-xs px-4 py-2 rounded-2xl"
                    style={{
                      background: msg.from === 'butler' ? 'rgba(245,240,232,0.06)' : 'linear-gradient(135deg, #C9A84C, #E8C878)',
                      border: msg.from === 'butler' ? '1px solid rgba(245,240,232,0.08)' : 'none',
                      borderRadius: msg.from === 'butler' ? '4px 18px 18px 18px' : '18px 4px 18px 18px',
                    }}
                  >
                    <p style={{
                      fontFamily: 'DM Sans, sans-serif',
                      color: msg.from === 'butler' ? 'rgba(245,240,232,0.75)' : '#060f1e',
                      fontSize: '13px',
                      lineHeight: 1.5,
                    }}>
                      {msg.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(201,168,76,0.12)' }}>
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder={`Ask ${butlerName}...`}
                  className="flex-1 px-4 py-2 rounded-full outline-none"
                  style={{
                    background: 'rgba(245,240,232,0.06)',
                    border: '1px solid rgba(201,168,76,0.15)',
                    color: '#F5F0E8',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '13px',
                  }}
                />
                <button
                  onClick={handleSend}
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', border: 'none', cursor: 'pointer' }}
                >
                  <Send size={14} color="#060f1e" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
