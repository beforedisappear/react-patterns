import { useState } from "react";
import { Card } from "./use-cards";
import { sortByOrder } from "../utils";

export function useFilterCards(cards: Card[]): {
  searchQuery: string;
  filteredCards: Card[];
  setSearchQuery: (value: string) => void;
  getColumnCards: (columnId: string, columnSearch?: string) => Card[];
} {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getColumnCards = (columnId: string, columnSearch: string = "") => {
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

  return { searchQuery, filteredCards, setSearchQuery, getColumnCards };
}
