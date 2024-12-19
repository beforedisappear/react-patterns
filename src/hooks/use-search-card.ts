import { useState } from "react";
import { Card, Column } from "../types";

interface Props {
  cards: Card[];
  columns: Column[];
}

export const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
  return [...items].sort((a, b) => a.order - b.order);
};

const filterByQueryCard = (query: string, card: Card) =>
  card.title.toLowerCase().includes(query.toLowerCase()) ||
  card.description.toLowerCase().includes(query.toLowerCase());

export function useSearchCard(props: Props) {
  const { cards, columns } = props;
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const filteredCards = cards.filter((card) =>
    filterByQueryCard(searchQuery, card),
  );
  const filteredUnsignedCards = filteredCards.filter(
    (card) =>
      card.columnId === null ||
      columns.every((col) => col.id !== card.columnId),
  );
  const sortedColumns = sortByOrder(columns);

  const getSortedColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    const cards = filteredCards.filter(
      (card) =>
        card.columnId === columnId &&
        (columnSearch === "" || filterByQueryCard(columnSearch, card)),
    );
    return sortByOrder(cards);
  };

  return {
    searchQuery,
    setSearchQuery,
    columnSearchQueries,
    setColumnSearchQueries,
    filteredCards,
    filteredUnsignedCards,
    sortedColumns,
    getSortedColumnCards,
  };
}
