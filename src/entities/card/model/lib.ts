import { Card } from "./types.ts";
import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";

export const getCardOrderByColumnId = (cards: Card[], columnId: string) => {
  return cards.filter((card) => card.columnId === columnId).length;
};

export const getColumnCards = (columnId: string, cards: Card[], q?: string) => {
  const columnSearch = q?.toLowerCase() || "";
  return sortByOrder(
    cards.filter(
      (card) =>
        card.columnId === columnId &&
        (columnSearch === "" ||
          card.title.toLowerCase().includes(columnSearch) ||
          card.description.toLowerCase().includes(columnSearch)),
    ),
  );
};
