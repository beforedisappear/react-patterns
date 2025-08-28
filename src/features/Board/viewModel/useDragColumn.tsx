import { useState } from "react";
import { useColumns, useCards } from "@/services/board";

import { getNewColumns } from "../domain/column";

import type { Column } from "@/kernel/board";

export const useDragColumn = () => {
  const { cards, setCards } = useCards({ shouldFetch: false });

  const { columns, updateColumns } = useColumns({
    shouldFetch: false,
    setCards,
    cards,
  });

  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      handleColumnDragEnd();
      return;
    }

    const updatedColumns = getNewColumns(
      columns,
      draggedColumn.id,
      targetColumnId,
    );

    updateColumns(updatedColumns);
    handleColumnDragEnd();
  };

  return {
    draggedColumn,
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragEnd,
  };
};
