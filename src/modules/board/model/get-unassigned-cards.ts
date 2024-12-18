import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";
import { Card, Column } from "../domain.ts";

export const getUnassignedCards = (boardCards: Card[], columns: Column[]) =>
  sortByOrder(
    boardCards.filter(
      (card) =>
        card.columnId === null ||
        columns.every((col) => col.id !== card.columnId),
    ),
  );
