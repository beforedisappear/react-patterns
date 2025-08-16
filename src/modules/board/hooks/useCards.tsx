import { useEffect, useSyncExternalStore } from "react";
import { Card } from "@/interfaces/board";
import { useBoardApi } from "./useBoardApi";

const cardsStore = {
  value: [] as Card[],
  getSnapshot: () => cardsStore.value,
  setCards: (value: Card[] | ((prevCards: Card[]) => Card[])) => {
    const newValue =
      typeof value === "function" ? value(cardsStore.value) : value;
    cardsStore.value = newValue;
    cardsStore.listeners.forEach((listener) => listener());
  },
  subscribe: (callback: () => void) => {
    cardsStore.listeners.push(callback);
    return () => {
      cardsStore.listeners = cardsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },
  listeners: [] as (() => void)[],
};

export const useCards = (args?: { shouldFetch?: boolean }) => {
  const { shouldFetch = true } = args ?? {};

  const cards = useSyncExternalStore(
    cardsStore.subscribe,
    cardsStore.getSnapshot,
  );

  const api = useBoardApi();

  const fetchCards = async () => {
    const fetchedCards = await api.getCards();
    cardsStore.setCards(fetchedCards);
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
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await api.createCard(newCard);

    cardsStore.setCards([...cards, newCard]);
  };

  const updateCard = async (card: Card) => {
    const updatedCard = await api.updateCard(card);
    cardsStore.setCards(cards.map((c) => (c.id === card.id ? updatedCard : c)));
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    cardsStore.setCards(cards.filter((card) => card.id !== id));
  };

  return {
    cards,
    setCards: cardsStore.setCards,
    createCard,
    updateCard,
    deleteCard,
  };
};
