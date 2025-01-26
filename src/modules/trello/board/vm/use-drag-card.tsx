import { Card, CardId, ColumnId } from "../../../../services/board/domain";
import { useState } from "react";

export const useDragCard = (
  cards: Card[],
  onMove?: ({
    title,
    description,
    columnId,
    order,
    id,
  }: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order?: number;
  }) => void,
) => {
  const [draggedCardId, setDraggedCardId] = useState<CardId | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const onDragStart = (e: React.DragEvent, cardId: CardId) => {
    e.stopPropagation();
    setDraggedCardId(cardId);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = (e: React.DragEvent, cardId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedCardId && draggedCardId !== cardId) {
      setDragOverCardId(cardId);
    }
  };

  const onCardDrop = async (
    e: React.DragEvent,
    targetColumnId: ColumnId,
    targetCardId?: CardId,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCardId) {
      setDragOverCardId(null);
      return;
    }

    if (targetCardId === draggedCardId) {
      setDragOverCardId(null);
      return;
    }

    const draggedCard = cards.find((card) => card.id === draggedCardId);
    if (draggedCard) {
      if (
        targetColumnId === draggedCard.columnId &&
        targetCardId === draggedCardId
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
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCardId,
            )
            .forEach((c) =>
              onMove?.({
                ...c,
                order: c.order + 1,
              }),
            );
        } else {
          newOrder = targetCards.length;
        }
      } else {
        newOrder = targetCards.length;
      }

      setDraggedCardId(null);
      setDragOverCardId(null);
      onMove?.({
        id: draggedCardId,
        title: draggedCard.title,
        description: draggedCard.description,
        columnId: targetColumnId,
        order: newOrder,
      });
    }
  };

  const onDragEnd = () => {
    setDraggedCardId(null);
    setDragOverCardId(null);
  };

  return {
    draggedCardId,
    dragOverCardId,
    onDragStart,
    onDragOver,
    onCardDrop,
    onDragEnd,
  };
};
