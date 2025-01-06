import { TCard } from '../../../5_kernel/board/types';

export const getColumnCards = (colId: string, cards: TCard[]) => {
  return cards.filter((c) => c.columnId === colId);
};
