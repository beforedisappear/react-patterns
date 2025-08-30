import { useState } from "react";
import { useCards } from "@/services/board";
import {
  getNewCardOrder,
  updateCardsOrder,
  updateDraggedCardOrder,
} from "../domain/card";

import type { Card, Column } from "@/kernel/board";
import type { DragEvent } from "react";

export const useDragCard = () => {
  const { cards, updateCards } = useCards({ shouldFetch: false });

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

    if (!draggedCard) return;

    if (cardId && draggedCard.id !== cardId) {
      setDragOverCardId(cardId);
    }
    e.dataTransfer.dropEffect = "move";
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

    const newOrder = getNewCardOrder(cards, targetColumnId, targetCardId);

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

  const getDragCardProps = (
    card: Card,
    column: Column,
  ): React.ComponentProps<"div"> => {
    return {
      onDragStart: (e: DragEvent) => handleCardDragStart(e, card),
      onDragOver: (e: DragEvent) => handleCardDragOver(e, card.id),
      onDrop: (e: DragEvent) => handleCardDrop(e, column.id, card.id),
    };
  };

  return {
    draggedCard,
    dragOverCardId,
    getDragCardProps,
    handleCardDragEnd,
    handleCardDragOver,
    handleCardDrop,
  };
};
