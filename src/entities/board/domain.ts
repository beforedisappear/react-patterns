import { sortByOrder } from "@/shared/lib/sort-by-order";
import { includesCaseInsensitive } from "@/shared/lib/string";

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

export const getCardFilterBySearchQuery =
  (searchQuery: string) =>
  ({ title, description }: { title: string; description: string }) =>
    includesCaseInsensitive({ string: title, searchString: searchQuery }) ||
    includesCaseInsensitive({ string: description, searchString: searchQuery });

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
