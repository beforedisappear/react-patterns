import { CardType } from "@/kernel/types";

export const getFilteredCardInColumn = (
  filteredCards: CardType[],
  columnId: string,
  columnSearch: string
): CardType[] => {
  const lowerCaseSearch = columnSearch.toLowerCase();

  return filteredCards.filter((card) =>
    card.columnId === columnId &&
    (columnSearch === "" || 
      card.title.toLowerCase().includes(lowerCaseSearch) || 
      card.description.toLowerCase().includes(lowerCaseSearch))
  );
};