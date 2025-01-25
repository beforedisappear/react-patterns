import { Dispatch, SetStateAction, useState } from "react";
import { TodoApi } from "../../../shared/api/todo-api.ts";
import { Column } from "./use-column.ts";

export function useDragColumn(
  columns: Column[],
  setColumns: Dispatch<SetStateAction<Column[]>>,
  resetCardDrag: () => void,
) {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [cardDragOverColumnId, setCardDragOverColumnId] = useState<string | null>(null);

  const getColumnDragProps = (column: Column) => ({
    onDragStart: (e: React.DragEvent<HTMLDivElement>) => handleColumnDragStart(e, column),
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => handleColumnDragOver(e, column.id),
    onDrop: (e: React.DragEvent<HTMLDivElement>) => handleColumnDrop(e, column.id),
    onDragEnd: () => {
      resetColumnDrag();
      resetCardDrag();
    },
  });

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!draggedColumn) {
      setCardDragOverColumnId(columnId);
    }
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (e: React.DragEvent, targetColumnId: string) => {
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
    await Promise.all(
      updatedColumns.map((col) => TodoApi.updateColumn(col.id, { order: col.order })),
    );
    setDraggedColumn(null);
    setDragOverColumnId(null);
    setCardDragOverColumnId(null);
  };

  const resetColumnDrag = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
    setCardDragOverColumnId(null);
  };

  return {
    cardDragOverColumnId,
    getColumnDragProps,
    resetColumnDrag,
    dragOverColumnId,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragStart,
  };
}
