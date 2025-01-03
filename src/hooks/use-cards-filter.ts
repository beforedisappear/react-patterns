import { sortByOrder } from "../shared/utils/sort-by-order";
import { Card } from "./use-cards";

export function useCardsFilter(cards: Card[], searchQuery: string) {
  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getColumnCards = (columnId: string, columnSearch: string) => {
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

  return { filteredCards, getColumnCards };
}
