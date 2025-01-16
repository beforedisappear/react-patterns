import { useEffect, useState } from "react";
import { API_BASE_URL } from "../App";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const fetchCards = async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json();
    setCards(data);
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const deleteCardsByColumnId = async (columnId: Card["columnId"]) => {
    setCards(
      cards.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
    );
  };

  const createCard = async (
    columnId: Card["columnId"],
    card: Omit<Card, "id" | "order">,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      ...card,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    setCards([...cards, newCard]);
  };

  const updateCard = async (card: Card) => {
    const { id, ...rest } = card;
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rest),
    });
    const updatedCard = await response.json();
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

  const moveCard = (
    draggedCard: Card,
    targetColumnId: Card["columnId"],
    newOrder: Card["order"],
  ) => {
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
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
      return updatedCards;
    });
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
