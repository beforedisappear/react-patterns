import { useEffect, useState } from "react";
import { Card } from "./use-cards";
import { Column } from "./use-columns";
import { sortByOrder } from "../utils";

export function useUnassignedCards(columns: Column[], filteredCards: Card[]) {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  const unassignedCards = sortByOrder(
    filteredCards.filter(
      (card) =>
        card.columnId === null ||
        columns.every((col) => col.id !== card.columnId),
    ),
  );

  return {
    unassignedCards,
    showUnassigned,
    setShowUnassigned,
  };
}
