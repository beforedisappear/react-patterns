import { useState } from "react";
import { Card } from "../../../app/App.tsx";
import { TodoApi } from "../../../shared/api/todo-api.ts";

export function useCard() {
  const [cards, setCards] = useState<Card[]>([]);
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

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
    await TodoApi.createCard(newCard);
    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await TodoApi.updateCard(
      id,
      title,
      description,
      columnId,
      order,
    );
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await TodoApi.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  return {
    cards,
    setCards,
    cardTitle,
    cardDescription,
    cardColumnId,
    editingCard,
    isCardModalOpen,
    setIsCardModalOpen,
    createCard,
    updateCard,
    deleteCard,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    setEditingCard,
  };
}
