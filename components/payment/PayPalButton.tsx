'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { useTranslations } from 'next-intl';
import { createPayOrder } from '@/utils/api';
import { VIP_PRICE } from '@/utils/types';

interface PayPalButtonProps {
  itemId: string;
  sessionId: string;
  onSuccess: () => void;
}

const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test';

export function PayPalButton({ itemId, sessionId, onSuccess }: PayPalButtonProps) {
  const t = useTranslations('checkout');

  if (!clientId || clientId === 'test') {
    return (
      <button
        onClick={onSuccess}
        className="w-full py-3 rounded-full font-medium text-sm"
        style={{ background: '#0070ba', color: '#fff' }}
      >
        {t('payWithPaypal')} (Demo — ${VIP_PRICE.toFixed(2)})
      </button>
    );
  }

  return (
    <PayPalScriptProvider options={{ clientId, currency: 'USD', intent: 'capture' }}>
      <PayPalButtons
        style={{ layout: 'vertical', color: 'gold', shape: 'pill' }}
        createOrder={async () => {
          const { orderId } = await createPayOrder(itemId, sessionId);
          return orderId;
        }}
        onApprove={async () => {
          onSuccess();
        }}
      />
    </PayPalScriptProvider>
  );
}
