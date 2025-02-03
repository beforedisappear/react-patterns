import { useEffect, useSyncExternalStore } from "react";
import { useCardsApi } from "./cards-api-context";
import { Card, CreatingCard } from "../types";

const cardsStore = {
  value: [] as Card[],
  listeners: [] as (() => void)[],

  getSnapshot: () => cardsStore.value,

  subscribe: (callback: () => void): (() => void) => {
    cardsStore.listeners.push(callback);
    return () => {
      cardsStore.listeners = cardsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setCards: (cards: Card[]) => {
    cardsStore.value = cards;
    cardsStore.listeners.forEach((listener) => listener());
  },
};

export function useCards({ shouldFetch = true } = {}) {
  const api = useCardsApi();

  const cards = useSyncExternalStore(
    cardsStore.subscribe,
    cardsStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch) return;
    fetchCards();
  }, [shouldFetch]);

  const fetchCards = async () => {
    const data = await api.fetchCards();
    cardsStore.setCards(data);
  };

  const createCard = async ({ columnId, title, description }: CreatingCard) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await api.createCard(newCard);
    fetchCards();
  };

  const updateCard = async ({
    id,
    title,
    description,
    columnId,
    order,
  }: Card) => {
    await api.updateCard({ id, title, description, columnId, order });
    fetchCards();
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    fetchCards();
  };

  async function moveCardsToUnassignedColumn(columnId: string) {
    const targetCards = cards.filter((card) => card.columnId === columnId);
    await Promise.all(
      targetCards.map((card) => api.updateCard({ ...card, columnId: null })),
    );
  }

  async function moveCards(
    draggedCard: Card,
    targetCardId: string | null,
    targetColumnId: string,
  ) {
    const isTheSameColumns = draggedCard.columnId === targetColumnId;

    const draggedColumnCards = cards.filter(
      (card) => card.columnId === draggedCard.columnId,
    );

    const targetColumnCards = cards.filter(
      (card) => card.columnId === targetColumnId,
    );

    const draggedCardIndex = draggedColumnCards.findIndex(
      (card) => card.id === draggedCard.id,
    );

    let targetCardIndex = 0;

    if (targetCardId) {
      targetCardIndex = targetColumnCards.findIndex(
        (card) => card.id === targetCardId,
      );
    }

    draggedColumnCards.splice(draggedCardIndex, 1);

    if (isTheSameColumns) {
      targetColumnCards.splice(draggedCardIndex, 1);
    }

    targetColumnCards.splice(targetCardIndex, 0, draggedCard);

    const updatedDraggedCards = draggedColumnCards.map((card, index) => ({
      ...card,
      order: index,
    }));
    const updatedTargetCards = targetColumnCards.map((card, index) => ({
      ...card,
      columnId: targetColumnId,
      order: index,
    }));

    const updatedCards = [...updatedDraggedCards, ...updatedTargetCards];

    await Promise.all(updatedCards.map(api.updateCard));
    await fetchCards();
  }

  return {
    cards,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
  };
}
