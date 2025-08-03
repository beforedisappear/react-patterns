import { useEffect, useState } from "react";
import { Card } from "../model/types";
import { useBoardApi } from "./useBoardApi";

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const api = useBoardApi();

  const fetchCards = async () => {
    const fetchedCards = await api.getCards();
    setCards(fetchedCards);
  };

  useEffect(() => {
    fetchCards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

    await api.createCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (card: Card) => {
    const updatedCard = await api.updateCard(card);
    setCards(cards.map((c) => (c.id === card.id ? updatedCard : c)));
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  return { cards, createCard, updateCard, deleteCard, setCards };
};
