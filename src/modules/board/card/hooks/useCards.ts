import { useEffect, useSyncExternalStore } from 'react';
import { useApiContext } from '../../../../shared/service/use-api-context';

const cardStore = {
  value: [] as Card[],
  listeners: [] as (() => void)[],
  setCards: (cards: Card[]) => {
    cardStore.value = cards;
    cardStore.listeners.forEach(listener => listener());
  },
  subscribe: (listener: () => void) => {
    cardStore.listeners.push(listener);
    return () => {
      cardStore.listeners = cardStore.listeners.filter(l => l !== listener);
    };
  },
  getSnapshot: () => cardStore.value,
};

export function useCards({ shouldFetch = true } = {}) {
  const { cardApi } = useApiContext();
  const cards = useSyncExternalStore(cardStore.subscribe, cardStore.getSnapshot);

  useEffect(() => {
    if (shouldFetch) {
      cardApi
        .getCards()
        .then(data => cardStore.setCards(data))
        .catch(() => cardStore.setCards([]));
    }
  }, [cardApi, shouldFetch]);

  const createCard = async (columnId: string, title: string, description: string) => {
    const newCard = await cardApi.createCard(columnId, title, description);
    cardStore.setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await cardApi.updateCard(id, title, description, columnId, order);
    cardStore.setCards(cards.map(card => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await cardApi.deleteCard(id);
    cardStore.setCards(cards.filter(card => card.id !== id));
  };

  const unassignCards = (columnId: string) => {
    cardStore.setCards(
      cards.map(card => (card.columnId === columnId ? { ...card, columnId: null } : card)),
    );
  };

  return {
    cards,
    setCards: cardStore.setCards,
    createCard,
    updateCard,
    deleteCard,
    unassignCards,
  };
}
