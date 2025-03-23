import { useEffect, useState } from 'react';
import { useApiContext } from '../../shared/service/use-api-context';

export function useCards() {
  const { cardApi } = useApiContext();
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    cardApi
      .getCards()
      .then(data => setCards(data))
      .catch(() => setCards([]));
  }, [cardApi]);

  const createCard = async (columnId: string, title: string, description: string) => {
    const newCard = await cardApi.createCard(columnId, title, description);
    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await cardApi.updateCard(id, title, description, columnId, order);
    setCards(cards.map(card => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await cardApi.deleteCard(id);
    setCards(cards.filter(card => card.id !== id));
  };

  const unassignCards = (columnId: string) => {
    setCards(cards.map(card => (card.columnId === columnId ? { ...card, columnId: null } : card)));
  };

  return {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
    unassignCards,
  };
}
