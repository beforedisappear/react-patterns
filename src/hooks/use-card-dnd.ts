import { useState } from "react";
import { Card } from "./use-cards";

export const UseCardDnd = (
  cards: Card[],
  updateCard: (card: Card) => void,
  moveCard: (
    draggedCard: Card,
    targetColumnId: Card["columnId"],
    newOrder: Card["order"],
  ) => void,
) => {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (
    e: React.DragEvent,

    cardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = "move";
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    // If dropping on the same card, do nothing
    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    // If dropping in the same column and position, do nothing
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
        // Update orders of other cards in the column
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id,
            )
            .map((card) => updateCard({ ...card, order: card.order + 1 })),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard({
      ...draggedCard,
      columnId: targetCardId ?? null,
      order: newOrder,
    });

    moveCard(draggedCard, targetColumnId ?? null, newOrder);
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCardDragEnd = () => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  return {
    draggedCard,
    handleCardDragEnd,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragStart,
    dragOverCardId,
  };
};
