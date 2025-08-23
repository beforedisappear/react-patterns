import { useState } from "react";
import { filterCards } from "../domain/card";
import { sortByOrder } from "../domain/common";

import type { Card, Column } from "@/kernel/board";

interface Props {
  cards: Card[];
  columns: Column[];
}

export const useFilter = ({ cards, columns }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");

  const allFilteredCards = filterCards(cards, searchQuery);

  const sortedColumns = sortByOrder(columns);

  const getColumnCards = (columnId: string) => {
    return sortByOrder(
      allFilteredCards.filter((card) => card.columnId === columnId),
    );
  };

  return {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  };
};
