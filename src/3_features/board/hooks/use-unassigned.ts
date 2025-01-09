import { TCard, TColumn } from '@/services/board';

import { getColumnIds, getUnassignedCards } from '../domain/board';
import { useMemo, useState } from 'react';

export const SHOW_UNASSIGNED_LOCAL_STORAGE_KEY = 'showUnassigned';

export const useUnassigned = ({ cards, columns }: { columns: TColumn[]; cards: TCard[] }) => {
  const [showUnassigned, setShowUnassigned] = useState<boolean>(() => {
    const saved = localStorage.getItem(SHOW_UNASSIGNED_LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : false;
  });

  const columnIds = useMemo(() => {
    return getColumnIds(columns);
  }, [columns]);

  const unassigned = useMemo(() => {
    return getUnassignedCards(cards, columnIds);
  }, [cards, columnIds]);

  const toggleUnassigned = () => {
    setShowUnassigned((prev) => {
      const newVal = !prev;
      localStorage.setItem(SHOW_UNASSIGNED_LOCAL_STORAGE_KEY, JSON.stringify(newVal));
      return newVal;
    });
  };

  return {
    showUnassigned,
    unassigned,
    toggleUnassigned,
  };
};
