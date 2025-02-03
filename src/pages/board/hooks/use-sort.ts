import { Card, Column } from "../types";

export function useSort({
  cards,
  columns,
}: {
  cards: Card[];
  columns: Column[];
}) {
  const sortedColumns = sortByOrder(columns);

  const sortedCardsByOrder = columns.flatMap((col) => {
    const colCards = cards.filter((card) => card.columnId === col.id);
    const sortColCards = sortByOrder(colCards);
    const sortColCardsWithNewOrders = setNewOrders(sortColCards);

    return sortColCardsWithNewOrders;
  });

  const sortedCardsMap = new Map<string, Card[]>();
  sortedCardsByOrder.forEach((card) => {
    if (card.columnId) {
      const colCards = sortedCardsMap.get(card.columnId) || [];
      colCards.push(card);
      sortedCardsMap.set(card.columnId, colCards);
    }
  });

  const getSortedCardsInColumn = (columnId: string) =>
    sortedCardsMap.get(columnId) || [];

  const unassignedCards = cards.filter((card) => !card.columnId);
  const sortUnassignedCards = sortByOrder(unassignedCards);
  const sortUnassignedCardsWithNewOrders = setNewOrders(sortUnassignedCards);

  return {
    getSortedCardsInColumn,
    sortedColumns,
    sortedUnassignedCards: sortUnassignedCardsWithNewOrders,
  };
}

function sortByOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

function setNewOrders<T extends { order: number }>(items: T[]): T[] {
  return items.map((item, index) => ({
    ...item,
    order: index,
  }));
}
