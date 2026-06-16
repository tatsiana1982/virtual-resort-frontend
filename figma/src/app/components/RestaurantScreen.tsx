import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { ScreenProps } from './types';

const MENU_CATEGORIES = ['Starters', 'Mains', 'Desserts', 'Drinks'];

const MENU: Record<string, { name: string; description: string; price: number; emoji: string; tag?: string }[]> = {
  Starters: [
    { name: 'Tuna Tataki', description: 'Seared yellowfin, ponzu citrus, micro greens, tobiko pearls', price: 38, emoji: '🐟', tag: 'Chef\'s Signature' },
    { name: 'Wagyu Carpaccio', description: 'A5 wagyu, truffle aioli, aged parmesan, capers, edible gold', price: 52, emoji: '🥩', tag: 'Premium' },
    { name: 'Lobster Bisque', description: 'Blue lobster, cognac cream, saffron rouille, artisan sourdough', price: 44, emoji: '🦞' },
    { name: 'Garden Tasting Plate', description: 'Heirloom vegetables, labneh, pomegranate, pistachio dukkah', price: 28, emoji: '🥗', tag: 'Vegan' },
  ],
  Mains: [
    { name: 'Whole Grilled Lobster', description: 'Maine lobster, herb butter, saffron risotto, microgreens', price: 145, emoji: '🦞', tag: 'Chef\'s Signature' },
    { name: 'Wagyu Tenderloin', description: 'Australian A5, bone marrow butter, truffle pomme purée, jus', price: 195, emoji: '🥩', tag: 'Premium' },
    { name: 'Sea Bass en Papillote', description: 'Wild sea bass, lemon confit, capers, fennel, tomato concassé', price: 88, emoji: '🐠' },
    { name: 'Black Truffle Risotto', description: 'Arborio, fresh black truffle, parmigiano reggiano, aged balsamic', price: 76, emoji: '🍄', tag: 'Vegetarian' },
  ],
  Desserts: [
    { name: 'Chocolate Soufflé', description: 'Valrhona 72%, Tahitian vanilla, crème anglaise', price: 38, emoji: '🍫', tag: 'Must Try' },
    { name: 'Tropical Vacherin', description: 'Mango sorbet, passion fruit curd, coconut meringue, gold leaf', price: 32, emoji: '🥭' },
    { name: 'Cheese Trolley Selection', description: 'Artisan cheeses, seasonal compotes, honeycomb, crackers', price: 55, emoji: '🧀' },
    { name: 'Azure Pearl Pavlova', description: 'Rose-scented meringue, lychee cream, exotic berry coulis', price: 34, emoji: '🍓', tag: 'Signature' },
  ],
  Drinks: [
    { name: 'Dom Pérignon 2015', description: 'Perfectly cellared champagne, chilled to perfection', price: 320, emoji: '🍾', tag: 'Collector' },
    { name: 'Sunset Mocktail', description: 'Hibiscus, coconut water, lychee, sparkling yuzu, fresh herbs', price: 22, emoji: '🍹', tag: 'Non-Alcoholic' },
    { name: 'Single Origin Coffee', description: 'Ethiopian Yirgacheffe, pour-over, with house chocolates', price: 18, emoji: '☕' },
    { name: 'Tropical Detox Juice', description: 'Pineapple, turmeric, ginger, alkaline coconut water', price: 24, emoji: '🥤', tag: 'Healthy' },
  ],
};

const VIP_DINNER = {
  name: 'VIP Starlight Dinner for Two',
  description: 'Private beach table, 7-course degustation, personal sommelier, live acoustic guitarist, and a keepsake menu',
  price: 480,
  emoji: '🌟',
};

export function RestaurantScreen({ state, onNavigate, onAddPurchase }: ScreenProps) {
  const [activeCategory, setActiveCategory] = useState('Starters');
  const [cart, setCart] = useState<{ name: string; price: number; emoji: string }[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [vipAdded, setVipAdded] = useState(false);

  const addToCart = (item: { name: string; price: number; emoji: string }) => {
    setCart(prev => [...prev, item]);
    onAddPurchase({ id: `restaurant-${item.name}`, name: item.name, price: item.price, category: 'Restaurant', emoji: item.emoji });
  };

  const addVip = () => {
    if (vipAdded) return;
    setVipAdded(true);
    onAddPurchase({ id: 'restaurant-vip', name: VIP_DINNER.name, price: VIP_DINNER.price, category: 'Restaurant VIP', emoji: VIP_DINNER.emoji });
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Restaurant fine dining"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,15,30,0.88)' }} />
      </div>

      <div className="relative z-10 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-8 pb-4 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('resort-hub')}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
            >
              <ArrowLeft size={14} />
            </button>
            <div>
              <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600 }}>Coral & Pearl</h1>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>Fine Dining Restaurant</p>
            </div>
          </div>
          <button
            onClick={() => setShowCart(true)}
            className="relative flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
          >
            <ShoppingCart size={16} />
            {cart.length > 0 && (
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#C9A84C', color: '#060f1e', position: 'absolute', top: '-8px', right: '-8px' }}>{cart.length}</span>
            )}
          </button>
        </div>

        {/* VIP banner */}
        <div className="px-5 mb-4 flex-shrink-0">
          <motion.button
            onClick={addVip}
            whileHover={!vipAdded ? { scale: 1.01 } : {}}
            className="w-full p-4 rounded-2xl flex items-center gap-4 text-left"
            style={{
              background: vipAdded ? 'rgba(201,168,76,0.15)' : 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.06))',
              border: `1px solid rgba(201,168,76,${vipAdded ? '0.5' : '0.3'})`,
              cursor: vipAdded ? 'default' : 'pointer',
            }}
          >
            <span className="text-3xl">{VIP_DINNER.emoji}</span>
            <div className="flex-1">
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '16px', fontWeight: 600 }}>{VIP_DINNER.name}</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.55)', fontSize: '12px', marginTop: '3px', lineHeight: 1.4 }}>{VIP_DINNER.description}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '20px', fontWeight: 600 }}>${VIP_DINNER.price}</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', color: vipAdded ? '#C9A84C' : 'rgba(245,240,232,0.4)', fontSize: '11px' }}>{vipAdded ? '✓ Reserved' : 'Reserve'}</p>
            </div>
          </motion.button>
        </div>

        {/* Category tabs */}
        <div className="px-5 mb-4 flex-shrink-0">
          <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-full flex-shrink-0 transition-all"
                style={{
                  background: activeCategory === cat ? 'linear-gradient(135deg, #C9A84C, #E8C878)' : 'rgba(245,240,232,0.06)',
                  color: activeCategory === cat ? '#060f1e' : 'rgba(245,240,232,0.6)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: activeCategory === cat ? 600 : 400,
                  border: activeCategory === cat ? 'none' : '1px solid rgba(245,240,232,0.12)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu items */}
        <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: 'none' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-3"
            >
              {MENU[activeCategory].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                  style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.07)' }}
                >
                  <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px', fontWeight: 600 }}>{item.name}</p>
                      {item.tag && (
                        <span className="px-2 py-0.5 rounded-full" style={{
                          background: 'rgba(201,168,76,0.15)',
                          border: '1px solid rgba(201,168,76,0.3)',
                          color: '#C9A84C',
                          fontFamily: 'DM Sans, sans-serif',
                          fontSize: '9px',
                          letterSpacing: '1px',
                        }}>{item.tag}</span>
                      )}
                    </div>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', marginTop: '3px', lineHeight: 1.5 }}>{item.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '18px', fontWeight: 600 }}>${item.price}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-3 py-1 rounded-full transition-all"
                      style={{
                        background: 'linear-gradient(135deg, #C9A84C, #E8C878)',
                        color: '#060f1e',
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '11px',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Add
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Cart modal */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4"
            style={{ background: 'rgba(6,15,30,0.8)', backdropFilter: 'blur(8px)' }}
            onClick={() => setShowCart(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="w-full max-w-md rounded-3xl p-6"
              style={{ background: '#0d1f38', border: '1px solid rgba(201,168,76,0.3)' }}
              onClick={e => e.stopPropagation()}
            >
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Your Order</h3>
              {cart.length === 0 ? (
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.4)', fontSize: '14px' }}>No items added yet</p>
              ) : (
                <>
                  <div className="flex flex-col gap-2 mb-4 max-h-48 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
                    {cart.map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.7)', fontSize: '13px' }}>{item.emoji} {item.name}</span>
                        <span style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px' }}>${item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 mb-4" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
                    <span style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '16px' }}>Total</span>
                    <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '20px', fontWeight: 600 }}>${cartTotal}</span>
                  </div>
                  <button
                    onClick={() => setShowCart(false)}
                    className="w-full py-3 rounded-full"
                    style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 600, letterSpacing: '2px', border: 'none', cursor: 'pointer' }}
                  >
                    PLACE ORDER
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
