import { TColumn } from '@/services/board';

import React, { useState } from 'react';

export const useDragColumns = ({
  reorderColumns,
  columns,
}: {
  columns: TColumn[];
  reorderColumns: (data: { sourceIndex: number; targetIndex: number }) => Promise<void>;
}) => {
  const [draggedColumn, setDraggedColumn] = useState<TColumn | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const handleColumnDragStart = (e: React.DragEvent, column: TColumn) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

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

    await reorderColumns({ sourceIndex, targetIndex });

    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const handleColDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  const getDragColumnProps = (column: TColumn): React.ComponentProps<'div'> => {
    return {
      draggable: true,
      onDragStart: (e: React.DragEvent<HTMLDivElement>) => {
        handleColumnDragStart(e, column);
      },
      onDragOver: (e: React.DragEvent<HTMLDivElement>) => {
        handleColumnDragOver(e, column.id);
      },
      onDrop: (e: React.DragEvent<HTMLDivElement>) => {
        handleColumnDrop(e, column.id);
      },
    };
  };

  return {
    draggedColumn,
    dragOverColumnId,
    handleColDragEnd,
    getDragColumnProps,
  };
};
