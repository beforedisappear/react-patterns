import { ColumnType } from "@/kernel/types";
import { useState } from "react";


export type DragState = "dragging" | "dragover" | undefined;

export type DragAndDropProps = {
  columnState: DragState;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
};

export const useDragColumn = (
  columns: ColumnType[],
  updateColumns: (updatedColumns: ColumnType[]) => void,
) => {
  const [draggedColumn, setDraggedColumn] = useState<ColumnType | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const getDragColumnStyle = (column?: ColumnType) => {
      if (draggedColumn?.id === column?.id) {
        return "dragging";
      }
      return undefined;
    };

  const handleColumnDragStart = (e: React.DragEvent, column: ColumnType) => {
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

    updateColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const dragColumnEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  return (column:ColumnType,  columnId: string, targetColumnId: string ): DragAndDropProps => ({
      columnState: getDragColumnStyle(column),
      onDragStart: (e) => handleColumnDragStart(e, column),
      onDragOver: (e) => handleColumnDragOver(e, columnId),
      onDrop: (e) => handleColumnDrop(e,targetColumnId),
      onDragEnd: dragColumnEnd,
  });
};
