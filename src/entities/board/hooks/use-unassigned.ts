import { useMemo, useState } from 'react';
import { Card, Column } from '../model/types';

export const SHOW_UNASSIGNED_LOCAL_STORAGE_KEY = 'showUnassigned';

export const useUnassigned = ({
  cards,
  columns,
}: {
  columns: Column[];
  cards: Card[];
}) => {
  const [showUnassigned, setShowUnassigned] = useState<boolean>(() => {
    const saved = localStorage.getItem(SHOW_UNASSIGNED_LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : false;
  });

  const columnIds = useMemo(() => {
    return columns.map((c) => c.id);
  }, [columns]);

  const unassigned = useMemo(() => {
    return cards.filter(
      (c) => c.columnId === null || !columnIds.includes(c.columnId)
    );
  }, [cards, columnIds]);

  const toggleUnassigned = () => {
    setShowUnassigned((prev) => {
      const newVal = !prev;
      localStorage.setItem(
        SHOW_UNASSIGNED_LOCAL_STORAGE_KEY,
        JSON.stringify(newVal)
      );
      return newVal;
    });
  };

  return {
    showUnassigned,
    unassigned,
    toggleUnassigned,
  };
};
