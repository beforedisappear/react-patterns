import { useEffect, useState } from "react";
import { Card } from "./use-cards";
import { Column } from "./use-columns";
import { sortByOrder } from "../utils";

export function useUnassignedCards(
  columns: Column[],
  filteredCards: Card[],
): {
  unassignedCards: Card[];
  showUnassignedCards: boolean;
  setShowUnassignedCards: (value: boolean) => void;
} {
  const [showUnassignedCards, setShowUnassignedCards] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassignedCards));
  }, [showUnassignedCards]);

  const unassignedCards = sortByOrder(
    filteredCards.filter(
      (card) =>
        card.columnId === null ||
        columns.every((col) => col.id !== card.columnId),
    ),
  );

  return {
    unassignedCards,
    showUnassignedCards,
    setShowUnassignedCards,
  };
}
