import { useEffect, useState } from "react";
import { useCardApi } from "./cardActionContext";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export const useCardActions = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const api = useCardApi();

  useEffect(() => {
    const fetchCards = async () => {
      const data = await api.fetchCards();
      setCards(data);
    };
    fetchCards();
  }, []);

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };
    api.createCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    await api.updateCard(id, title, description, columnId, order);
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === id) {
          return { ...card, columnId, order };
        }
        if (
          card.columnId === columnId &&
          card.order >= order &&
          card.id !== id
        ) {
          return { ...card, order: card.order };
        }
        return card;
      });
      return updatedCards;
    });
  };

  const deleteCard = async (id: string) => {
    api.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  return {
    cards,
    createCard,
    updateCard,
    deleteCard,
  };
};
