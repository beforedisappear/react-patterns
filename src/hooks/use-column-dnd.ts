import { useState } from "react";
import { Column } from "./use-columns";

export const UseColumnDnd = (
  moveColumn: (
    draggedColumnId: Column["id"],
    targetColumnId: Column["id"],
  ) => void,
) => {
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

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    setDraggedColumn(null);
    setDragOverColumnId(null);

    moveColumn(draggedColumn.id, targetColumnId);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  return {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragEnd,
  };
};
