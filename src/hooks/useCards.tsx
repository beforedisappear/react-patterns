import { useEffect, useState } from "react";
import { Card } from "../types";
import { API_BASE_URL } from "../constants";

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

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    setCards([...cards, newCard]);
  };

  const updateCard = async (card: Card) => {
    const response = await fetch(`${API_BASE_URL}/cards/${card.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
    });
    const updatedCard = await response.json();
    setCards(cards.map((c) => (c.id === card.id ? updatedCard : c)));
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

  return { cards, createCard, updateCard, deleteCard, setCards };
};
