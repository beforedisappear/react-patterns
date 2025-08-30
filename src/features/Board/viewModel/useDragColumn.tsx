import { useState } from "react";
import type { DragEvent } from "react";
import { useColumns } from "@/services/board";

import { getNewColumns } from "../domain/column";

import type { Column } from "@/kernel/board";

export const useDragColumn = () => {
  const { columns, updateColumns } = useColumns({ shouldFetch: false });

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

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const handleColumnDrop = async (e: DragEvent, targetColumnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      handleColumnDragEnd();
      return;
    }

    const updatedColumns = getNewColumns(
      columns,
      draggedColumn.id,
      targetColumnId,
    );

    updateColumns(updatedColumns);
    handleColumnDragEnd();
  };

  const getDragColumnProps = (column: Column): React.ComponentProps<"div"> => {
    return {
      onDragStart: (e: DragEvent) => handleColumnDragStart(e, column),
      onDragOver: (e: DragEvent) => handleColumnDragOver(e, column.id),
      onDrop: (e: DragEvent) => handleColumnDrop(e, column.id),
    };
  };

  return {
    draggedColumn,
    dragOverColumnId,
    getDragColumnProps,
    handleColumnDragEnd,
  };
};
