import { useState } from "react";
import { Card } from "../../hooks/types";

export function useDragCard(
  moveCard: ({
    targetCardId,
    targetColumnId,
    draggedCard,
  }: {
    targetCardId: string;
    targetColumnId: string;
    draggedCard: Card;
  }) => Promise<void>,
) {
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

    moveCard({
      targetCardId: targetCardId!,
      targetColumnId: targetColumnId,
      draggedCard: draggedCard,
    });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleDragCardEnd = () => {
    setDraggedCard(null);

    setDragOverCardId(null);
  };

  return {
    dragOverCardId,
    draggedCard,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
    handleDragCardEnd,
  };
}
