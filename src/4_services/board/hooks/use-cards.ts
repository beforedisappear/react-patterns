import { BoardService } from '../board.api';
import { boardStore } from '../board.store';
import { sortByOrder } from '../lib/sort-by-order';
import { TCard } from '../domain';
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

  const reorderCards = async ({
    targetCardId,
    targetColumnId,
    draggedCard,
  }: {
    targetCardId?: string;
    targetColumnId: string;
    draggedCard: TCard;
  }) => {
    const targetCards = cards.filter((card) => card.columnId === targetColumnId);
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        // Update orders of other cards in the column
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id
            )
            .map((card) =>
              updateCard?.(card.id, card.title, card.description, card.columnId, card.order + 1)
            )
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard?.(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder
    );

    // Update local state
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return {
            ...card,
            columnId: targetColumnId,
            order: newOrder,
          };
        }
        if (
          card.columnId === targetColumnId &&
          card.order >= newOrder &&
          card.id !== draggedCard.id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
      return updatedCards;
    });
  };

  useEffect(() => {
    if (shouldFetch)
      BoardService.getCards().then((res) => {
        setCards(res);
      });
  }, []);

  return {
    cards: sortByOrder(cards),
    reorderCards,
    createCard,
    updateCard,
    deleteCard,
  };
};
