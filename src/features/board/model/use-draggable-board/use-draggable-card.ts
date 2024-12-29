import { useState, DragEvent } from "react";
import { Card } from "../../domain.ts";

export const useDraggableCard = (
  { cards, setCards }: { cards: Card[]; setCards: (setCards: Card[]) => void },
  {
    updateCard,
  }: {
    updateCard: (updateCardDto: {
      id: string;
      title: string;
      description: string;
      columnId: string | null;
      order: number;
      userId: string | null;
    }) => Promise<void>;
  },
) => {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);

  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const handleCardDragStart = (e: DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (
    e: DragEvent,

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
              updateCard({
                id: card.id,
                title: card.title,
                description: card.description,
                columnId: card.columnId,
                order: card.order + 1,
                userId: card.userId ?? null,
              }),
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
    await updateCard({
      id: draggedCard.id,
      title: draggedCard.title,
      description: draggedCard.description,
      columnId: targetColumnId,
      order: newOrder,
      userId: draggedCard.userId ?? null,
    });

    const updatedCards = cards.map((card) => {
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

    setCards(updatedCards);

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
