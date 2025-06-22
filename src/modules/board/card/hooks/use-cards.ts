import { useEffect, useSyncExternalStore } from "react";
import { API_BASE_URL } from "@/shared/utils/constants";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

const cardsStore = {
  values: [] as Card[],
  getSnapshot() {
    return cardsStore.values;
  },

  listeners: [] as (() => void)[],
  subscribe(callback: () => void): () => void {
    cardsStore.listeners.push(callback);
    return () => {
      cardsStore.listeners = cardsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setCards(cards: Card[]) {
    cardsStore.values = cards;
    cardsStore.listeners.forEach((listener) => listener());
  },
};

export function useCards({ shouldFetch = true } = {}) {
  const cards = useSyncExternalStore<Card[]>(
    cardsStore.subscribe,
    cardsStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch) return;
    fetchCards();
  }, [shouldFetch]);

  const fetchCards = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards`);
      const data = await response.json();
      cardsStore.setCards(data);
    } catch (error) {
      console.error("Error fetching cards:", error);
    }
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
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    cardsStore.setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order }),
    });
    const updatedCard = await response.json();
    cardsStore.setCards(
      cards.map((card) => (card.id === id ? updatedCard : card)),
    );
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    cardsStore.setCards(cards.filter((card) => card.id !== id));
  };

  const updateCardsColumn = (
    draggedCardId: Card["id"],
    targetColumnId: string,
    newOrder: number,
  ) => {
    const updatedCards = cardsStore.getSnapshot().map((card) => {
      if (card.id === draggedCardId) {
        return { ...card, columnId: targetColumnId, order: newOrder };
      }
      if (
        card.columnId === targetColumnId &&
        card.order >= newOrder &&
        card.id !== draggedCardId
      ) {
        return { ...card, order: card.order + 1 };
      }
      return card;
    });

    cardsStore.setCards(updatedCards);
  };

  const resetCardsColumn = (id: string) => {
    cardsStore.setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    cards,
    createCard,
    updateCard,
    deleteCard,
    updateCardsColumn,
    resetCardsColumn,
  };
}
