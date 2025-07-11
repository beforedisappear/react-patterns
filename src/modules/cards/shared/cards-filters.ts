import { sortByOrder } from "@/shared";

import type { Card } from "@/interfaces/card-modal-events";

export function cardsFilters(cards: Card[], searchQuery: string) {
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

  return { filteredCards, getColumnCards };
}
