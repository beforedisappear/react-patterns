import { useState } from 'react';
import { Card } from '../App';

export function useDrageCard({
  cards,
  setCards,
  updateCard,
}: {
  updateCard: (
    cardId: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
  cards: Card[];
  setCards: React.Dispatch<React.SetStateAction<Card[]>>;
}) {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDrop = async (
    targetColumnId: string,
    targetCardId?: string
  ) => {
    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    if (
      targetColumnId === draggedCard.columnId &&
      targetCardId === draggedCard.id
    ) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.filter(
      (card) => card.columnId === targetColumnId
    );
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id
            )
            .map((card) =>
              updateCard(
                card.id,
                card.title,
                card.description,
                card.columnId,
                card.order + 1
              )
            )
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      newOrder = targetCards.length;
    }

    await updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder
    );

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

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCardDragOver = (e: React.DragEvent, cardId?: string) => {
    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = 'move';
    }
  };

  return {
    draggedCard,
    dragOverCardId,
    handleCardDrop,
    handleCardDragOver,
    setDraggedCard,
    setDragOverCardId,
  };
}
