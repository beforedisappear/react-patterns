import { TCard, TColumn } from '@/services/board';

import React, { useState } from 'react';

export const useCardDrag = ({
  reorderCards,
}: {
  reorderCards: (data: {
    targetCardId?: string;
    targetColumnId: string;
    draggedCard: TCard;
  }) => Promise<void>;
}) => {
  const [draggedCard, setDraggedCard] = useState<TCard | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDragStart = (e: React.DragEvent, card: TCard) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleCardDragOver = (
    e: React.DragEvent,

    cardId?: string
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string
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
    if (targetColumnId === draggedCard.columnId && targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    reorderCards({ draggedCard, targetCardId, targetColumnId });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCardDragEnd = () => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const getDragCardProps = (card: TCard, column: TColumn): React.ComponentProps<'div'> => {
    return {
      draggable: true,
      onDragStart: (e: React.DragEvent<HTMLDivElement>) => {
        handleCardDragStart(e, card);
      },
      onDragOver: (e: React.DragEvent<HTMLDivElement>) => {
        handleCardDragOver(e, card.id);
      },
      onDrop: (e: React.DragEvent<HTMLDivElement>) => {
        handleCardDrop(e, column.id, card.id);
      },
    };
  };

  return {
    cardProps: { handleCardDragOver, handleCardDragStart, handleCardDrop },
    dragOverCardId,
    handleCardDragEnd,
    draggedCard,
    getDragCardProps,
  };
};
