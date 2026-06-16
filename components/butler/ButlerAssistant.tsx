'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2 } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { ScreenId, BUTLER_FREE_SCREENS } from '@/utils/types';
import { butlerChat } from '@/utils/api';

interface Message {
  from: 'butler' | 'guest';
  text: string;
}

interface ButlerAssistantProps {
  currentScreen: ScreenId;
  butlerGender: 'male' | 'female' | null;
  guestName: string;
}

function toHistory(messages: Message[]) {
  return messages.map((msg) => ({
    role: msg.from === 'guest' ? ('user' as const) : ('assistant' as const),
    content: msg.text,
  }));
}

export function ButlerAssistant({ currentScreen, butlerGender, guestName }: ButlerAssistantProps) {
  const t = useTranslations('butler');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPulsing, setIsPulsing] = useState(true);

  if (!butlerGender || BUTLER_FREE_SCREENS.includes(currentScreen)) return null;

  const butlerName = butlerGender === 'female' ? t('female') : t('male');
  const butlerEmoji = butlerGender === 'female' ? '🌸' : '🎩';

  const sendToButler = async (message: string, priorMessages: Message[]) => {
    const { reply } = await butlerChat({
      message,
      screen: currentScreen,
      locale,
      guestName: guestName || 'Guest',
      butlerGender,
      history: toHistory(priorMessages),
    });
    return reply;
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { from: 'guest', text: input.trim() };
    const priorMessages = messages;
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setError(null);
    try {
      const reply = await sendToButler(userMsg.text, priorMessages);
      setMessages((prev) => [...prev, { from: 'butler', text: reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('chatError'));
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = async () => {
    setIsOpen(true);
    setIsPulsing(false);
    if (messages.length === 0) {
      setLoading(true);
      setError(null);
      try {
        const reply = await sendToButler('__greeting__', []);
        setMessages([{ from: 'butler', text: reply }]);
      } catch (err) {
        setError(err instanceof Error ? err.message : t('chatError'));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <motion.button
        onClick={handleOpen}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', boxShadow: '0 8px 32px rgba(201,168,76,0.5)' }}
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            style={{ background: '#0d1f38', border: '1px solid rgba(201,168,76,0.3)', maxHeight: '480px' }}
          >
            <div className="flex items-center justify-between p-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(201,168,76,0.15)', background: 'rgba(201,168,76,0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.1))', border: '1px solid rgba(201,168,76,0.4)' }}>
                  {butlerEmoji}
                </div>
                <div>
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '15px', fontWeight: 600 }}>{butlerName}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '11px' }}>{t('yourButler')}</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ color: 'rgba(245,240,232,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'guest' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-xs px-4 py-2 rounded-2xl"
                    style={{
                      background: msg.from === 'butler' ? 'rgba(245,240,232,0.06)' : 'linear-gradient(135deg, #C9A84C, #E8C878)',
                      borderRadius: msg.from === 'butler' ? '4px 18px 18px 18px' : '18px 4px 18px 18px',
                    }}
                  >
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: msg.from === 'butler' ? 'rgba(245,240,232,0.75)' : '#060f1e', fontSize: '13px', lineHeight: 1.5 }}>
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}
              {loading && <Loader2 className="animate-spin mx-auto" size={20} color="#C9A84C" />}
              {error && (
                <p className="text-xs text-center" style={{ color: '#e57373' }}>
                  {error}
                </p>
              )}
            </div>

            <div className="p-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(201,168,76,0.12)' }}>
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t('askPlaceholder', { name: butlerName })}
                  className="flex-1 px-4 py-2 rounded-full outline-none"
                  style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.15)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
                />
                <button onClick={handleSend} disabled={loading} className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', border: 'none', cursor: 'pointer' }}>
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
