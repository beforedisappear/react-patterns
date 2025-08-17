import { useState } from "react";
import { sortByOrder } from "@/shared/lib/sortByOrder";
import { Card, Column } from "@/interfaces/board";

interface Props {
  cards: Card[];
  columns: Column[];
}

export const useFilter = ({ cards, columns }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");

  const allFilteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
