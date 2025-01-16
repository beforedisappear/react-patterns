import { useState } from "react";
import { Card } from "./use-cards";

export const useFilterCards = (cards: Card[]) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const changeSearchQuery = (value: string) => {
    setSearchQuery(value);
  };

  return { filteredCards, searchQuery, changeSearchQuery };
};
