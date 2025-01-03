import { useState } from "react";
import { Column } from "./use-columns";

export function useColumnDrag(
  reorderColumns: (draggedColumnId: string, targetColumnId: string) => void,
) {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const dragStart = (column: Column) => {
    setDraggedColumn(column);
  };

  const dragOver = (columnId: string) => {
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const dragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const drop = (targetColumnId: string) => {
    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      dragEnd();
      return;
    }

    reorderColumns(draggedColumn.id, targetColumnId);
    dragEnd();
  };

  return {
    dragOverColumnId,
    dragStart,
    dragOver,
    dragEnd,
    drop,
  };
}
