import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ScreenProps } from './types';

const FOOD_CATEGORIES = ['Breakfast', 'Light Bites', 'Mains', 'Desserts', 'Beverages'];

const MENU: Record<string, { name: string; description: string; price: number; emoji: string; tag?: string }[]> = {
  Breakfast: [
    { name: 'Azure Pearl Eggs Benedict', description: 'Poached eggs, wagyu ham, hollandaise, toasted brioche, caviar garnish', price: 42, emoji: '🍳', tag: 'Signature' },
    { name: 'Tropical Açaí Bowl', description: 'Wild açaí, mango, dragon fruit, granola, honey from our bees', price: 28, emoji: '🥣' },
    { name: 'Full Island Breakfast', description: 'Eggs, local sausages, roasted tomatoes, mushrooms, baked beans, toast', price: 48, emoji: '🍽️' },
    { name: 'Croissant & Confiture', description: 'Butter croissants, house-made tropical jams, Normandy butter, coffee', price: 22, emoji: '🥐' },
  ],
  'Light Bites': [
    { name: 'Lobster Club Sandwich', description: 'Fresh lobster, avocado, heirloom tomato, aioli on artisan sourdough', price: 65, emoji: '🥪', tag: 'Premium' },
    { name: 'Wagyu Beef Sliders', description: 'Mini brioche, A5 wagyu, truffle cheese, caramelised onion', price: 58, emoji: '🍔' },
    { name: 'Cheese & Charcuterie Board', description: 'Curated European cheeses, prosciutto, fig jam, artisan crackers', price: 75, emoji: '🧀' },
  ],
  Mains: [
    { name: 'Grilled Sea Bass', description: 'Line-caught, lemon-caper beurre blanc, saffron potatoes, microgreens', price: 88, emoji: '🐠' },
    { name: 'Truffle Pasta', description: 'Fresh tagliatelle, 24-month parmesan, fresh black truffle shavings', price: 72, emoji: '🍝', tag: 'Vegetarian' },
    { name: 'Wagyu Burger', description: 'A5 wagyu patty, aged cheddar, truffle mayo, twice-cooked fries', price: 95, emoji: '🍔', tag: 'Chef\'s Choice' },
  ],
  Desserts: [
    { name: 'Dark Chocolate Fondant', description: 'Valrhona 70%, vanilla ice cream, salted caramel, gold dust', price: 36, emoji: '🍫' },
    { name: 'Tropical Fruit Platter', description: 'Dragon fruit, rambutan, lychee, passion fruit, edible flowers', price: 28, emoji: '🍈' },
    { name: '💎 Premium Dessert Box', description: 'House macarons, truffles, pralines, chocolate bonbons, fruit jellies — a celebration in a box', price: 95, emoji: '💎', tag: 'Premium' },
  ],
  Beverages: [
    { name: 'Artisan Coffee Selection', description: 'Single origin pour-over, espresso, or cold brew — your choice', price: 18, emoji: '☕' },
    { name: 'Fresh Juice Cleanse', description: 'Three pressed juices: green detox, tropical sunrise, ginger shot', price: 32, emoji: '🥤' },
    { name: 'Premium Champagne', description: 'Moët Impérial in an ice bucket, served in crystal flutes', price: 280, emoji: '🍾' },
  ],
};

export function RoomServiceScreen({ state, onNavigate, onAddPurchase }: ScreenProps) {
  const [activeCategory, setActiveCategory] = useState('Breakfast');
  const [cart, setCart] = useState<{ name: string; price: number; emoji: string }[]>([]);
  const [ordered, setOrdered] = useState(false);
  const [deliveryAnimation, setDeliveryAnimation] = useState(false);

  const addToCart = (item: { name: string; price: number; emoji: string }) => {
    setCart(prev => [...prev, item]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    cart.forEach(item => {
      onAddPurchase({ id: `rs-${item.name}`, name: item.name, price: item.price, category: 'Room Service', emoji: item.emoji });
    });
    setOrdered(true);
    setDeliveryAnimation(true);
    setTimeout(() => setDeliveryAnimation(false), 5000);
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=1920&h=1080&fit=crop&auto=format&q=85"
          alt="Azure Pearl Room Service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(6,15,30,0.9)' }} />
      </div>

      <div className="relative z-10 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-4 px-5 pt-8 pb-4 flex-shrink-0">
          <button
            onClick={() => onNavigate('resort-hub')}
            className="flex items-center gap-2 px-4 py-2 rounded-full flex-shrink-0"
            style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(201,168,76,0.2)', color: '#F5F0E8', fontFamily: 'DM Sans, sans-serif', fontSize: '13px' }}
          >
            <ArrowLeft size={14} />
          </button>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '24px', fontWeight: 600 }}>In-Suite Dining</h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px' }}>Available 24 hours · Delivery in 25 min</p>
          </div>
          {cart.length > 0 && (
            <button
              onClick={placeOrder}
              className="ml-auto px-4 py-2 rounded-full flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 600, border: 'none', cursor: 'pointer' }}
            >
              Order (${cartTotal})
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="px-5 mb-4 flex-shrink-0">
          <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {FOOD_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full flex-shrink-0"
                style={{
                  background: activeCategory === cat ? 'linear-gradient(135deg, #C9A84C, #E8C878)' : 'rgba(245,240,232,0.06)',
                  color: activeCategory === cat ? '#060f1e' : 'rgba(245,240,232,0.6)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '12px',
                  fontWeight: activeCategory === cat ? 600 : 400,
                  border: activeCategory === cat ? 'none' : '1px solid rgba(245,240,232,0.1)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: 'none' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-3"
            >
              {MENU[activeCategory].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                  style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.07)' }}
                >
                  <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p style={{ fontFamily: 'Playfair Display, serif', color: '#F5F0E8', fontSize: '15px', fontWeight: 600 }}>{item.name}</p>
                      {item.tag && (
                        <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: '9px' }}>
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.5)', fontSize: '12px', marginTop: '3px', lineHeight: 1.4 }}>{item.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <p style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '17px', fontWeight: 600 }}>${item.price}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-3 py-1 rounded-full"
                      style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C878)', color: '#060f1e', fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600, border: 'none', cursor: 'pointer' }}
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

      {/* Delivery animation overlay */}
      <AnimatePresence>
        {deliveryAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(6,15,30,0.92)', backdropFilter: 'blur(20px)' }}
          >
            <div className="text-center p-8 max-w-sm mx-4">
              <motion.div
                animate={{ x: ['-100vw', '0px'] }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="text-7xl mb-6"
              >
                🛎️
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
              >
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '26px', fontWeight: 600, marginBottom: '10px' }}>
                  Order Received!
                </h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(245,240,232,0.65)', fontSize: '14px', lineHeight: 1.6, marginBottom: '8px' }}>
                  Your order is being prepared with care by our culinary team.
                </p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', color: '#C9A84C', fontSize: '13px' }}>
                  Estimated delivery: 25 minutes
                </p>
                <div className="mt-5 flex items-center justify-center gap-2">
                  {['🧑‍🍳', '→', '🥘', '→', '🛏️'].map((s, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.8 + i * 0.2 }}
                      style={{ fontSize: i % 2 === 1 ? '14px' : '24px', color: i % 2 === 1 ? 'rgba(245,240,232,0.3)' : 'inherit' }}
                    >{s}</motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
