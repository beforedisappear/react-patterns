import { useEffect, useState } from "react";
import { useCardsApi } from "./cards-api-context";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const api = useCardsApi();

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    const data = await api.fetchCards();
    setCards(data);
  };

  const deleteCardsByColumnId = async (columnId: Card["columnId"]) => {
    const targetCards = cards.filter((card) => card.columnId === columnId);
    await Promise.all(
      targetCards.map((card) => api.updateCard({ ...card, columnId: null })),
    );
  };

  const createCard = async (
    columnId: Card["columnId"],
    card: Omit<Card, "id" | "order">,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      ...card,
      columnId: columnId,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await api.createCard(newCard);
    fetchCards();
  };

  const updateCard = async (card: Card) => {
    api.updateCard(card);
    fetchCards();
  };

  const deleteCard = async (id: string) => {
    api.deleteCard(id);
    fetchCards();
  };

  const moveCard = async (
    draggedCard: Card,
    targetColumnId: Card["columnId"],
    newOrder: Card["order"],
  ) => {
    const updatedCards = cards.map((card) => {
      if (card.id === draggedCard.id) {
        return { ...card, columnId: targetColumnId, order: newOrder };
      }
      if (
        card.columnId === targetColumnId &&
        card.order >= newOrder &&
        card.id !== draggedCard.id
      ) {
        return { ...card, order: card.order + 1 };
      }
      return card;
    });
    await Promise.all(updatedCards.map(api.updateCard));
    await fetchCards();
  };

  return {
    cards,
    deleteCardsByColumnId,
    createCard,
    updateCard,
    deleteCard,
    moveCard,
  };
};
