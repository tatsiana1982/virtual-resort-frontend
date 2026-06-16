'use client';

import { useCallback, useState } from 'react';

export function useServiceCart(placeOrderDelayMs = 300) {
  const [cart, setCart] = useState<Set<string>>(new Set());
  const [ordered, setOrdered] = useState(false);
  const [placing, setPlacing] = useState(false);

  const add = useCallback((id: string) => {
    setCart((prev) => new Set([...prev, id]));
  }, []);

  const has = useCallback((id: string) => cart.has(id), [cart]);

  const placeOrder = useCallback(() => {
    if (cart.size === 0 || ordered || placing) return;
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setOrdered(true);
    }, placeOrderDelayMs);
  }, [cart.size, ordered, placing, placeOrderDelayMs]);

  return {
    cart,
    count: cart.size,
    ordered,
    placing,
    add,
    has,
    placeOrder,
  };
}
