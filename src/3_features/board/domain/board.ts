import { TCard, TColumn } from '@/services/board';

export const getColumnCards = (colId: string, cards: TCard[]) => {
  return cards.filter((c) => c.columnId === colId);
};

export const filterCards = ({ cards, searchQuery }: { cards: TCard[]; searchQuery: string }) => {
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
};

export const getUnassignedCards = (cards: TCard[], columnIds: TColumn['id'][]) => {
  return cards.filter((c) => c.columnId === null || !columnIds.includes(c.columnId));
};

export const getColumnIds = (columns: TColumn[]) => columns.map((c) => c.id);
