import { ICard } from "./App.tsx";

export const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
  return [...items].sort((a, b) => a.order - b.order);
};
export const getFilteredCards = (cards: ICard[], searchQuery: string) =>
  cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );
export const handleCardDragStart = (
  e: React.DragEvent,
  card: ICard,
  dragCardSetter: React.Dispatch<React.SetStateAction<ICard | null>>,
) => {
  e.stopPropagation();
  dragCardSetter(card);
  e.dataTransfer.effectAllowed = "move";
};