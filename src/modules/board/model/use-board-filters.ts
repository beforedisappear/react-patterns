import { useState } from "react";

import { Store } from "../../../shared/store";
import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";

export const useBoardFilters = ({ columns, cards }: Store) => {
  const [cardSearchQuery, setCardSearchQuery] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(cardSearchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(cardSearchQuery.toLowerCase()),
  );

  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return {
    cardSearchQuery,
    setCardSearchQuery,
    columnSearchQueries,
    setColumnSearchQueries,
    getColumnCards,
    filteredCards,
    columns,
  };
};
