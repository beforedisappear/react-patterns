import { useState } from "react";
import { Card } from "../interfaces";

export const useCardDragAndDrop = (
  cards: Card[],
  updateCard: (card: Card) => void,
) => {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    card: Card,
  ) => {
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
              updateCard({
                ...card,
                order: card.order + 1,
              }),
            ),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      newOrder = targetCards.length;
    }

    await updateCard({
      ...draggedCard,
      columnId: targetColumnId,
      order: newOrder,
    });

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
    handleCardDragOver,
    handleCardDrop,
    handleCardDragEnd,
  };
};
