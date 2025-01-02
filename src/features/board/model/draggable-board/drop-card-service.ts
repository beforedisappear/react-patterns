import { Card } from "../../domain";

const getTargetCard = ({
  cards,
  targetCardId,
}: {
  cards: Card[];
  targetCardId: string | undefined;
}): Card | null => {
  if (!targetCardId) {
    return null;
  }

  return cards.find((card) => card.id === targetCardId) ?? null;
};

const getNewOrder = ({
  cards,
  targetColumnId,
  targetCard,
}: {
  cards: Card[];
  targetColumnId: string;
  targetCard: Card | null;
}): number => {
  if (!targetCard) {
    const targetCards = cards.filter(
      (card) => card.columnId === targetColumnId,
    );

    return targetCards.length;
  }

  return targetCard.order;
};

const getDraggedCardUpdateDto = ({
  draggedCard,
  newOrder,
  targetColumnId,
}: {
  draggedCard: {
    id: string;
    title: string;
    description: string;
    userId?: string | null;
  };
  targetColumnId: string | null;
  newOrder: number;
}) => ({
  id: draggedCard.id,
  title: draggedCard.title,
  description: draggedCard.description,
  columnId: targetColumnId,
  order: newOrder,
  userId: draggedCard.userId ?? null,
});

const getNonDraggedCardsUpdateDtos = ({
  cards,
  newOrder,
  draggedCard,
  targetColumnId,
  targetCard,
}: {
  cards: Card[];
  newOrder: number;
  draggedCard: { id: string };
  targetColumnId: string;
  targetCard: unknown;
}) => {
  if (!targetCard) {
    return [];
  }

  return cards
    .filter(
      (card) =>
        card.columnId === targetColumnId &&
        card.order >= newOrder &&
        card.id !== draggedCard.id,
    )
    .map((card) => ({
      id: card.id,
      title: card.title,
      description: card.description,
      columnId: card.columnId,
      order: card.order + 1,
      userId: card.userId ?? null,
    }));
};

const getOptimisticCards = ({
  cards,
  draggedCard,
  targetColumnId,
  newOrder,
}: {
  cards: Card[];
  draggedCard: Card;
  targetColumnId: string;
  newOrder: number;
}): Card[] =>
  cards.map((card) => {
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

export const dropCardService = {
  getOptimisticCards,
  getTargetCard,
  getDraggedCardUpdateDto,
  getNonDraggedCardsUpdateDtos,
  getNewOrder,
};
