import { useState } from "react";
import { Column } from "./use-columns";
import { Card } from "./use-cards";

export function useDnd({
  moveColumns,
  moveCards,
}: {
  moveColumns: (
    sourceColumnId: string,
    targetColumnId: string,
  ) => Promise<void>;
  moveCards: (
    draggedCard: Card,
    targetCardId: string | null,
    targetColumnId: string,
  ) => Promise<void>;
}) {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const resetDnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  const dndColumnStart = (column: Column) => {
    setDraggedColumn(column);
  };

  const dndColumnOver = (overColumnId: string) => {
    if (!draggedColumn || draggedColumn.id === overColumnId) {
      setDragOverColumnId(null);
    }
    setDragOverColumnId(overColumnId);
  };

  const dndColumnDrop = async (targetColumnId: string) => {
    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      resetDnd();
      return;
    }
    await moveColumns(draggedColumn.id, targetColumnId);
    resetDnd();
  };

  const dndCardStart = (card: Card) => {
    setDraggedCard(card);
  };

  const dndCardOver = (overCardId: string | null) => {
    if (!draggedCard || draggedCard.id === overCardId) {
      setDragOverCardId(null);
      return;
    }
    setDragOverCardId(overCardId);
  };

  const dndCardDrop = async (
    targetCardId: string | null,
    targetColumnId: string,
  ) => {
    if (!draggedCard || draggedCard.id === targetCardId) {
      resetDnd();
      return;
    }

    await moveCards(draggedCard, targetCardId, targetColumnId);

    resetDnd();
  };

  return {
    dndColumnStart,
    dndColumnOver,
    dndColumnDrop,
    draggedColumn,
    dragOverColumnId,
    dndCardStart,
    dndCardOver,
    dndCardDrop,
    draggedCard,
    dragOverCardId,
    resetDnd,
  };
}
