import { Card } from "../types";

export function useFilter({
  cards,
  searchQuery,
  columnSearchQueries,
}: {
  cards: Card[];
  searchQuery: string;
  columnSearchQueries: Record<string, string>;
}) {
  const filterCardsByTotalQuery = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filterCardsByColumnQuery = filterCardsByTotalQuery.filter((card) => {
    const query = columnSearchQueries[card.columnId || ""]
      ? columnSearchQueries[card.columnId || ""]
      : "";
    return (
      query === "" ||
      card.title.toLowerCase().includes(query.toLowerCase()) ||
      card.description.toLowerCase().includes(query.toLowerCase())
    );
  });

  return { filteredCards: filterCardsByColumnQuery };
}
