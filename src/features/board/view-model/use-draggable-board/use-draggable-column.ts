import { useState, DragEvent } from "react";
import { Column } from "../../domain";

export const useDraggableColumn = (
  {
    columns,
    setColumns,
  }: { columns: Column[]; setColumns: (columns: Column[]) => void },
  {
    updateApiColumn,
  }: {
    updateApiColumn: (updateColumnDto: {
      id: string;
      title: string;
      order: number;
    }) => Promise<unknown>;
  },
) => {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const handleColumnDragStart = (e: DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (e: DragEvent, targetColumnId: string) => {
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
    await Promise.all(
      updatedColumns.map((col) =>
        updateApiColumn({ ...col, id: col.id, order: col.order }),
      ),
    );
  };

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  return {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDrop,
    handleColumnDragOver,
    handleColumnDragEnd,
  };
};
