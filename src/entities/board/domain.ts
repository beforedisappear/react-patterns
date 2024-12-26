import { sortByOrder } from "@/shared/lib/sort-by-order.ts";

export type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
};

export type Column = {
  id: string;
  title: string;
  order: number;
};

export type BoardStore = {
  cards: Card[];
  columns: Column[];
  setCards: (cards: Card[]) => void;
  updateCard: (card: Card) => void;
  updateColumn: (column: Column) => void;
  setColumns: (columns: Column[]) => void;
  getCardsCountByColumnId: (columnId: string) => number;
  getColumnsCount: () => number;
  addCard: (card: Card) => void;
  addColumn: (column: Column) => void;
  removeCardById: (cardId: string) => void;
  removeColumnById: (columnId: string) => void;
};

export const getCardFilterBySearchQuery =
  (searchQuery: string) => (card: { title: string; description: string }) =>
    card.title.toLowerCase().includes(searchQuery) ||
    card.description.toLowerCase().includes(searchQuery);

export const getColumnCards = (columnId: string, boardCards: Card[]): Card[] =>
  sortByOrder(boardCards.filter((card: Card) => card.columnId === columnId));

export const getUnassignedCards = (
  boardCards: Card[],
  columns: { id: string }[],
) =>
  sortByOrder(
    boardCards.filter(
      (card) =>
        card.columnId === null ||
        columns.every((col) => col.id !== card.columnId),
    ),
  );

export const getSortableBoardColumns = (columns: Column[]): Column[] =>
  sortByOrder(columns);
