import { CardType } from "@/kernel/types";

// Функция для фильтрации карточек по запросу
export const getFilterCards = (cards: CardType[], searchQuery: string): CardType[] => {
  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
};