'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { AppState, PurchasedItem, GeneratedImage } from '@/utils/types';

const STORAGE_KEY = 'azure-pearl-journey';

const INITIAL: AppState = {
  butlerGender: null,
  guestName: '',
  selectedRoom: null,
  stayDuration: 5,
  checkInDate: '2025-08-15',
  userPhoto: null,
  purchasedItems: [],
  generatedImages: [],
  sessionId: '',
};

interface JourneyContextValue {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  addPurchase: (item: PurchasedItem) => void;
  addGeneratedImage: (img: GeneratedImage) => void;
  resetJourney: () => void;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        setState({ ...INITIAL, ...parsed, sessionId: parsed.sessionId || crypto.randomUUID() });
      } else {
        setState((s) => ({ ...s, sessionId: crypto.randomUUID() }));
      }
    } catch {
      setState((s) => ({ ...s, sessionId: crypto.randomUUID() }));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const updateState = useCallback((updates: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const addPurchase = useCallback((item: PurchasedItem) => {
    setState((prev) => {
      if (prev.purchasedItems.some((i) => i.id === item.id)) return prev;
      return { ...prev, purchasedItems: [...prev.purchasedItems, item] };
    });
  }, []);

  const addGeneratedImage = useCallback((img: GeneratedImage) => {
    setState((prev) => ({
      ...prev,
      generatedImages: [...prev.generatedImages.filter((g) => g.scene !== img.scene), img],
    }));
  }, []);

  const resetJourney = useCallback(() => {
    const newSession = crypto.randomUUID();
    setState({ ...INITIAL, sessionId: newSession });
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...INITIAL, sessionId: newSession }));
  }, []);

  if (!hydrated) return null;

  return (
    <JourneyContext.Provider value={{ state, updateState, addPurchase, addGeneratedImage, resetJourney }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  const ctx = useContext(JourneyContext);
  if (!ctx) throw new Error('useJourney must be used within JourneyProvider');
  return ctx;
}
