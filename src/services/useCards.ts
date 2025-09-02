import { useEffect, useState } from "react";
import { API_BASE_URL } from "../features/todo/TodoList.tsx";
import { ICard } from "../shared/types.ts";

export const useCards = () => {
  const [cards, setCards] = useState<ICard[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json() as ICard[];
    setCards(data);
  };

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
      selectedUserId: null
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    card: ICard,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${card.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
    });
    const updatedCard = await response.json() as ICard;
    setCards(prevCards => prevCards.map((item) => (card.id === item.id ? updatedCard : item)));
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

  return { cards, setCards,
    deleteCard, createCard, updateCard, searchQuery, setSearchQuery,
  };
}