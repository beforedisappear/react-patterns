import { Column, ColumnId } from "../domain";
import { useState } from "react";
import { useColumnRepository } from "../model/columns/column-repository.tsx";

export const useDragbleColumn = (columns: Column[], onSubmit: () => void) => {
  const columnRepo = useColumnRepository();
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<ColumnId | null>(
    null,
  );

  const onColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const onColumnDragOver = (e: React.DragEvent, columnId: ColumnId) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const onColumnDrop = async (e: React.DragEvent, targetColumnId: string) => {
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

    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setDraggedColumn(null);
    setDragOverColumnId(null);

    await Promise.all(
      updatedColumns.map((col) => columnRepo.updateColumn({ ...col })),
    );
    onSubmit();
  };

  return {
    dragOverColumnId,
    onColumnDragStart,
  };
};
