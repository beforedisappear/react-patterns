import { useState, DragEvent } from "react";
import { Column } from "../../domain";
import { dropColumnService } from "../../model/draggable-board/drop-column-service";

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

    const updatedColumns = dropColumnService.getUpdatedColumns({
      columns,
      targetColumnId,
      draggedColumnId: draggedColumn.id,
    });

    Promise.all(updatedColumns.map(updateApiColumn));

    setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);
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
