import { useEffect, useSyncExternalStore } from 'react';
import { createGlobalStore } from '@/shared/store/createGlobalStore';
import { useApiContext } from '@/shared/service';

const cardStore = createGlobalStore<Card[]>([]);

export function useCards({ shouldFetch = true } = {}) {
  const { cardApi } = useApiContext();
  const cards = useSyncExternalStore(cardStore.subscribe, cardStore.getSnapshot);

  useEffect(() => {
    if (shouldFetch) {
      cardApi
        .getCards()
        .then(data => cardStore.set(data))
        .catch(() => cardStore.set([]));
    }
  }, [cardApi, shouldFetch]);

  const createCard = async (columnId: string, title: string, description: string) => {
    const newCard = await cardApi.createCard(columnId, title, description);
    cardStore.set([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await cardApi.updateCard(id, title, description, columnId, order);
    cardStore.set(cards.map(card => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await cardApi.deleteCard(id);
    cardStore.set(cards.filter(card => card.id !== id));
  };

  const unassignCards = (columnId: string) => {
    cardStore.set(
      cards.map(card => (card.columnId === columnId ? { ...card, columnId: null } : card)),
    );
  };

  return {
    cards,
    setCards: cardStore.set,
    createCard,
    updateCard,
    deleteCard,
    unassignCards,
  };
}
