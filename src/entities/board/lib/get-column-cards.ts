import { Card } from '../model/types';

export const getColumnCards = (colId: string, cards: Card[]) => {
  return cards.filter((c) => c.columnId === colId);
};
