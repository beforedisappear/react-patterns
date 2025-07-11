import { useState, type Dispatch, type SetStateAction } from "react";

import { useColumnsAPI } from "./columns-api-context";

import type { Column } from "@/interfaces/column-modal-events";

export function useColumnDrag({
  columns,
  setColumns,
}: {
  columns: Column[];
  setColumns: Dispatch<SetStateAction<Column[]>>;
}) {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const api = useColumnsAPI();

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

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    // Update all columns in the backend
    await Promise.all(updatedColumns.map((col) => api.updateColumn(col)));
  };

  return {
    dragOverColumnId,
    onDragEndColumn: () => {
      setDraggedColumn(null);
      setDragOverColumnId(null);
    },
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
  };
}
