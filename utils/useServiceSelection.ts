'use client';

import { useCallback, useState } from 'react';

export function useServiceSelection() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState(false);

  const select = useCallback((id: string) => {
    setSelected((prev) => new Set([...prev, id]));
    setConfirmed(true);
  }, []);

  const isSelected = useCallback((id: string) => selected.has(id), [selected]);

  return { selected, confirmed, select, isSelected };
}
