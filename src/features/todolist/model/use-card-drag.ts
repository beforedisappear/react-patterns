import { Dispatch, SetStateAction, useState } from "react";
import { Card } from "../../../shared/api/todo-api.ts";

export function useCardDrag(
  cards: Card[],
  updateCard: (data: Card) => Promise<void>,
  setCards: Dispatch<SetStateAction<Card[]>>,
  resetColumnDrag: () => void,
  cardDragOverColumnId: string,
) {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const getCardDragProps = (card: Card) => ({
    onDragStart: (e: React.DragEvent<HTMLDivElement>) => handleCardDragStart(e, card),
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => handleCardDragOver(e, card.id),
    onDrop: (e: React.DragEvent<HTMLDivElement>) =>
      handleCardDrop(e, cardDragOverColumnId, card.id),
    onDragEnd: () => {
      resetCardDrag();
      resetColumnDrag();
    },
  });

  const resetCardDrag = () => {
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (e: React.DragEvent, cardId?: string) => {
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
    if (targetColumnId === draggedCard.columnId && targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.filter((card) => card.columnId === targetColumnId);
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

    const newCardData: Card = {
      id: draggedCard.id,
      title: draggedCard.title,
      description: draggedCard.description,
      columnId: targetColumnId,
      order: newOrder,
    };

    // Update the dragged card
    await updateCard(newCardData);

    // Update local state
    setCards((prevCards: Card[]) => {
      return prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return { ...card, columnId: targetColumnId, order: newOrder };
        }
        if (
          card.columnId === targetColumnId &&
          card.order >= newOrder &&
          card.id !== draggedCard.id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
    });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  return {
    resetCardDrag,
    getCardDragProps,
    draggedCard,
    dragOverCardId,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragStart,
    setDraggedCard,
    setDragOverCardId,
  };
}
