import type { Card, Column } from "@/kernel/board";

export const filterCards = (cards: Card[], searchQuery: string) => {
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );
};

export const getNewCardOrder = (
  cards: Card[],
  targetColumnId: string,
  targetCardId?: string,
) => {
  const targetCards = cards.filter((card) => card.columnId === targetColumnId);

  let newOrder: number;

  if (!targetCardId) {
    // When dropping in an empty column or at the end of a column
    newOrder = targetCards.length;
    return newOrder;
  }

  const targetCard = cards.find((card) => card.id === targetCardId);

  if (!targetCard) {
    newOrder = targetCards.length;
    return newOrder;
  }

  newOrder = targetCard.order;

  return newOrder;
};

export const getUnassignedCards = (cards: Card[], columns: Column[]) => {
  return cards.filter(
    (card) =>
      card.columnId === null ||
      columns.every((col) => col.id !== card.columnId),
  );
};
