import { useEffect, useState, useCallback } from "react";
import { useCardsAPI } from "./cards-api-context";
import type { Card } from "@/interfaces/card-modal-events";

export function useCards() {
  const [cards, setCards] = useState<Card[]>([]);
  const api = useCardsAPI();

  const fetchCards = useCallback(async () => {
    const data = await api.fetchCards();
    setCards(data);
  }, [api]);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
    assign?: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
      assign: assign ?? null,
    };
    await api.createCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    assign: string | null,
  ) => {
    const updatedCard = await api.updateCard({
      id,
      title,
      order,
      description,
      columnId,
      assign,
    });

    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  return { cards, setCards, createCard, updateCard, deleteCard };
}
