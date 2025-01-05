import { useMemo, useState } from "react";
import { Card } from "../../entities/card";
import { sortByOrder } from "../../shared/lib/sort-by-order.ts";
import { Column } from "../../entities/columns";

export const useUnassigned = (cards: Card[], columns: Column[]) => {
  const [showUnassigned, setShowUnassigned] = useState<boolean>(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  const handleChangeUnassigned = () => {
    setShowUnassigned((prevState) => {
      localStorage.setItem("showUnassigned", JSON.stringify(!prevState));
      return !prevState;
    });
  };

  const unassignedCards = useMemo(
    () =>
      sortByOrder(
        cards.filter(
          (card) =>
            card.columnId === null ||
            columns.every((col) => col.id !== card.columnId),
        ),
      ),
    [cards, columns],
  );

  return {
    unassignedCards,
    showUnassigned,
    toggleUnassignedButton: (
      <button
        onClick={handleChangeUnassigned}
        className={`px-4 py-2 rounded border ${
          showUnassigned
            ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
      </button>
    ),
  };
};
