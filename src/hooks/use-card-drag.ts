import { useState } from "react";
import { Card } from "./use-cards";

export function useCardDrag(
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void,
  updateCardsColumn: (
    draggedCardId: Card["id"],
    targetColumnId: string,
    newOrder: number,
  ) => void,
) {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const dragStart = (card: Card) => {
    setDraggedCard(card);
  };

  const dragOver = (cardId?: string) => {
    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
    }
  };

  const dragEnd = () => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const drop = async (
    cards: Card[],
    targetColumnId: string,
    targetCardId?: string,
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
      (card) => card.columnId === targetColumnId,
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
                card.id !== draggedCard.id,
            )
            .map((card) =>
              updateCard(
                card.id,
                card.title,
                card.description,
                card.columnId,
                card.order + 1,
              ),
            ),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      newOrder = targetCards.length;
    }

    updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder,
    );
    updateCardsColumn(draggedCard.id, targetColumnId, newOrder);
    dragEnd();
  };

  return {
    draggedCard,
    dragOverCardId,
    dragStart,
    dragOver,
    dragEnd,
    drop,
  };
}
