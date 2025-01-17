import { useState } from "react";
import { Column } from "../../domain";
import { useColumnRepository } from "./column-repository.tsx";

export const useDragColumn = (columns: Column[], onSucces: () => void) => {
  const columnRepo = useColumnRepository();
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const onColumnDragStart = (column: Column) => {
    setDraggedColumn(column);
  };

  const onColumnDragOver = (columnId: string) => {
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const onColumnDrop = async (targetColumnId: string) => {
    console.log(targetColumnId);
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

    // setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    // Update all columns in the backend
    await Promise.all(
      updatedColumns.map((col) => columnRepo.updateColumn(col)),
    ).then(onSucces);
  };

  return {
    dragOverColumnId,
    draggedColumn,
    onColumnDragStart,
    onColumnDragOver,
    onColumnDrop,
  };
};
