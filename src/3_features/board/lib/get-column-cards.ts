import { TCard } from '@/kernel/board';

export const getColumnCards = (colId: string, cards: TCard[]) => {
  return cards.filter((c) => c.columnId === colId);
};
