import { useState, DragEvent } from "react";
import { Card } from "../../domain";
import { dropCardService } from "../../model/draggable-board/drop-card-service";

export const useDraggableCard = (
  { cards, setCards }: { cards: Card[]; setCards: (setCards: Card[]) => void },
  {
    updateApiCard,
  }: {
    updateApiCard: (updateCardDto: {
      id: string;
      title: string;
      description: string;
      columnId: string | null;
      order: number;
      userId: string | null;
    }) => Promise<unknown>;
  },
) => {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);

  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDragStart = (e: DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (e: DragEvent, cardId?: string) => {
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
    e: DragEvent,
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

    const targetCard = dropCardService.getTargetCard({
      cards,
      targetCardId,
    });

    const newOrder = dropCardService.getNewOrder({
      cards,
      targetCard,
      targetColumnId,
    });

    Promise.all(
      dropCardService
        .getNonDraggedCardsUpdateDtos({
          cards,
          draggedCard,
          targetColumnId,
          newOrder,
          targetCard,
        })
        .map(updateApiCard),
    );

    updateApiCard(
      dropCardService.getDraggedCardUpdateDto({
        draggedCard,
        targetColumnId,
        newOrder,
      }),
    );

    setCards(
      dropCardService.getOptimisticCards({
        cards,
        draggedCard,
        targetColumnId,
        newOrder,
      }),
    );

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCardDragEnd = () => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  return {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragEnd,
  };
};
