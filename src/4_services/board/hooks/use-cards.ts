import { BoardService } from '../board.service';
import { boardStore } from '../board.store';
import { useEffect } from 'react';

export const useCards = ({ shouldFetch }: { shouldFetch?: boolean }) => {
  const cards = boardStore.use.cards();
  const setCards = boardStore.use.setCards();
  const addCardToStore = boardStore.use.addCard();
  const deleteCardFromStore = boardStore.use.deleteCard();
  const updateCardInStore = boardStore.use.updateCard();

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
    workerId?: string
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
      workerId,
    };

    await BoardService.createCard(newCard);

    addCardToStore(newCard);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    workerId?: string
  ) => {
    const updatedCard = await BoardService.updateCard({
      id,
      title,
      description,
      columnId,
      order,
      workerId,
    });

    updateCardInStore(updatedCard);
  };

  const deleteCard = async (id: string) => {
    await BoardService.deleteCard(id);

    deleteCardFromStore(id);
  };

  useEffect(() => {
    if (shouldFetch)
      BoardService.getCards().then((res) => {
        setCards(res);
      });
  }, []);

  return {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
  };
};
