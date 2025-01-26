import { useState } from "react";
import { Column, ColumnId } from "../../../../services/board/domain";

export const useDragColumn = (
  columns: Column[],
  onMove?: ({
    title,
    id,
    order,
  }: {
    id: string;
    title: string;
    order: number;
  }) => void,
) => {
  const [draggedColumnId, setDraggedColumnId] = useState<ColumnId | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const onColumnDragStart = (e: React.DragEvent, columnId: ColumnId) => {
    e.stopPropagation();
    setDraggedColumnId(columnId);
    console.log(columnId);
    e.dataTransfer.effectAllowed = "move";
  };

  const onColumnDragOver = (e: React.DragEvent, columnId: ColumnId) => {
    e.stopPropagation();
    e.preventDefault();

    if (columnId && draggedColumnId !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const onColumnDrop = async (e: React.DragEvent, targetColumnId: ColumnId) => {
    e.preventDefault();
    e.stopPropagation();

    // Проверка, что draggedColumnId установлен
    if (draggedColumnId === null || draggedColumnId === targetColumnId) {
      setDraggedColumnId(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumnId);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    if (sourceIndex === -1 || targetIndex === -1) {
      setDraggedColumnId(null);
      setDragOverColumnId(null);
      return;
    }

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    updatedColumns.forEach((col) =>
      onMove?.({
        ...col,
      }),
    );
    setDraggedColumnId(null);
    setDragOverColumnId(null);
  };

  const onColumnDragEnd = () => {
    setDraggedColumnId(null);
    setDragOverColumnId(null);
  };

  return {
    dragOverColumnId,
    draggedColumnId,
    onColumnDragStart,
    onColumnDragOver,
    onColumnDrop,
    onColumnDragEnd,
  };
};
