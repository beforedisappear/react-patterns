import { Card, Column } from "@/interfaces/todolist";
import { useState } from "react";

type useFiltersOutput = {
  sortedColumns: Column[];
  getColumnCards: (columnId: string, columnSearchQuery: string) => Card[];
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  searchQuery: string;
  filteredCards: Card[];
  sortByOrder: <
    T extends {
      order: number;
    },
  >(
    items: T[],
  ) => T[];
};

export function useFilters({
  columns,
  cards,
}: {
  columns: Column[];
  cards: Card[];
}): useFiltersOutput {
  const [searchQuery, setSearchQuery] = useState("");

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const sortedColumns: Column[] = sortByOrder(columns);

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getColumnCards = (columnId: string, columnSearchQuery: string) => {
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearchQuery === "" ||
            card.title.toLowerCase().includes(columnSearchQuery) ||
            card.description.toLowerCase().includes(columnSearchQuery)),
      ),
    );
  };

  return {
    sortedColumns,
    getColumnCards,
    setSearchQuery,
    searchQuery,
    filteredCards,
    sortByOrder,
  };
}
