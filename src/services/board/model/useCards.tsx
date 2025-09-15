import { useEffect, useSyncExternalStore } from "react";
import { useBoardApi } from "./useBoardApi";

import { createStore } from "@/shared/store/createStore";

import type { Card } from "@/kernel/board";

const cardsStore = createStore<Card[]>([]);

export const useCards = (args?: { shouldFetch?: boolean }) => {
  const { shouldFetch = true } = args ?? {};

  const cards = useSyncExternalStore(
    cardsStore.subscribe,
    cardsStore.getSnapshot,
  );

  const api = useBoardApi();

  const fetchCards = async () => {
    const fetchedCards = await api.getCards();
    cardsStore.setValue(fetchedCards);
  };

  useEffect(() => {
    if (!shouldFetch || cards.length > 0) {
      return;
    }

    fetchCards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldFetch, cards.length]);

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
    assigneeId: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      assigneeId,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await api.createCard(newCard);

    cardsStore.setValue([...cards, newCard]);
  };

  const updateCard = async (card: Card) => {
    const updatedCard = await api.updateCard(card);
    cardsStore.setValue(cards.map((c) => (c.id === card.id ? updatedCard : c)));
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    cardsStore.setValue(cards.filter((card) => card.id !== id));
  };

  const updateCards = async (
    cardsUpdater: (prevCards: Card[]) => Card[],
    updatedDraggedCard: Card,
  ) => {
    updateCard(updatedDraggedCard);

    cardsStore.setValue(cardsUpdater);
  };

  const updateCardsOrder = (cards: Card[]) => {
    cardsStore.setValue(cards);
  };

  return {
    cards,
    // setCards: cardsStore.setValue,
    createCard,
    updateCard,
    deleteCard,
    updateCards,
    updateCardsOrder,
  };
};
