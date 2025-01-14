import { useState } from "react";
import { Column } from "./use-columns";
import { Card } from "./use-cards";

export function useDnd() {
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

  return {
    draggedColumn,
    selectDraggedColumn: (column: Column | null) => setDraggedColumn(column),

    dragOverColumnId,
    selectDragOverColumnId: (columnId: string | null) =>
      setDragOverColumnId(columnId),
    draggedCard,
    selectDraggedCard: (card: Card | null) => setDraggedCard(card),
    dragOverCardId,
    selectDragOverCardId: (cardId: string | null) => setDragOverCardId(cardId),
    resetDnd,
  };
}
