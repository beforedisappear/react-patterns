import { useEffect, useState } from "react";
import { Card } from "../types";
import { useAPIContext } from "../context/use-api-context";


export function useCards() {
  const { card } = useAPIContext();
  const [cards, setCards] = useState<Card[]>([]);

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
    await card.createCard(newCard);
    setCards((prev) => [...prev, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await card.updateCard({
      id,
      title,
      description,
      columnId,
      order,
    });
    setCards((prev) =>
      prev.map((card) => (card.id === id ? updatedCard : card)),
    );
  };

  const deleteCard = async (id: string) => {
    await card.deleteCard(id);
    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  const deleteCardFromColumn = (columnId: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
    );
  };

  useEffect(() => {
    const getCards = async () => {
      const data = await card.getCards();
      setCards(data);
    };

    getCards();
  }, [card]);

  return {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
    deleteCardFromColumn,
  };
}
