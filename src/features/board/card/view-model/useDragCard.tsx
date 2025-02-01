import { CardType } from "@/kernel/types";
import { useState } from "react";

export type DragState = "dragging" | "dragover" | undefined;

export type DragAndDropProps = {
  state: DragState;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
};

export const useDragCard = (
  cards: CardType[],
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>,
) => {
  const [draggedCard, setDraggedCard] = useState<CardType | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const getDragCardStyle = (card?: CardType) => {
    if (draggedCard?.id === card?.id) {
      return "dragging";
    }
    if (dragOverCardId === card?.id) {
      return "dragover";
    }
    return undefined;
  };

  const handleCardDragStart = (e: React.DragEvent, card?: CardType) => {
    e.stopPropagation();
    if (card) {
      setDraggedCard(card);
    }
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (e: React.DragEvent, cardId?: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedCard && cardId && draggedCard.id !== cardId) {
      setDragOverCardId(cardId);
    }
  };

  const handleCardDrop = async (e: React.DragEvent, targetColumnId?: string, targetCardId?: string) => {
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
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId || "",
      newOrder,
    );

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const dragCardEnd = (e: React.DragEvent) => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };



  return (targetColumnId?: string, card?: CardType): DragAndDropProps => ({
    state: getDragCardStyle(card),
    onDragStart: (e) => handleCardDragStart(e, card),
    onDragOver: (e) => handleCardDragOver(e, card?.id),
    onDrop: (e) => handleCardDrop(e, targetColumnId, card?.id),
    onDragEnd: dragCardEnd,
  });
};