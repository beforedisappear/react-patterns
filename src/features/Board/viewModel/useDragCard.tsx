import { useState } from "react";
import { useCards } from "@/services/board";
import {
  getNewCardOrder,
  updateCardsOrder,
  updateDraggedCardOrder,
} from "../domain/card";

import type { Card } from "@/kernel/board";

export const useDragCard = () => {
  const { cards, updateCards } = useCards({ shouldFetch: false });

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

    if (!draggedCard) return;

    if (cardId && draggedCard.id !== cardId) {
      setDragOverCardId(cardId);
    }
    e.dataTransfer.dropEffect = "move";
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

    const newOrder = getNewCardOrder(cards, targetColumnId, targetCardId);

    // Update the dragged card
    // await updateCard({
    //   ...draggedCard,
    //   columnId: targetColumnId,
    //   order: newOrder,
    // });

    // // Update local state
    // setCards((prevCards: Card[]) => {
    //   let updatedCards = updateCardsOrder(
    //     prevCards,
    //     targetColumnId,
    //     draggedCard.id,
    //     newOrder,
    //   );

    //   updatedCards = updateDraggedCardOrder(
    //     updatedCards,
    //     draggedCard.id,
    //     newOrder,
    //   );

    //   return updatedCards;
    // });

    const carsUpdater = (prevCards: Card[]) => {
      let updatedCards = updateCardsOrder(
        prevCards,
        targetColumnId,
        draggedCard.id,
        newOrder,
      );

      updatedCards = updateDraggedCardOrder(
        updatedCards,
        draggedCard.id,
        newOrder,
      );

      return updatedCards;
    };

    const updatedDraggedCard = {
      ...draggedCard,
      columnId: targetColumnId,
      order: newOrder,
    };

    updateCards(carsUpdater, updatedDraggedCard);

    handleCardDragEnd();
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
