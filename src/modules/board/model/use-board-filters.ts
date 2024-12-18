import { useState } from "react";

import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";

import { Card, Column } from "../domain.ts";

type GodHookProps = {
  cards: Card[];
  columns: Column[];
};

export const useBoardFilters = ({ columns, cards }: GodHookProps) => {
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
