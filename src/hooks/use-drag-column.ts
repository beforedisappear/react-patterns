import { useState } from 'react';
import { API_BASE_URL, Column, ColumnId } from '../App';

export function useDragColumn({
  columns,
  onSuccess,
}: {
  columns: Column[];
  onSuccess?: (columns: Column[]) => void;
}) {
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<ColumnId | null>(
    null
  );

  const handleColumnDragOver = (columnId: ColumnId) => {
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDragStart = (column: Column) => {
    setDraggedColumn(column);
  };

  const handleColumnDrop = async (targetColumnId: ColumnId) => {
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

    onSuccess?.(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    await Promise.all(
      updatedColumns.map((col) =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: col.order }),
        })
      )
    );
  };

  return {
    draggedColumn,
    dragOverColumnId,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    setDraggedColumn,
    setDragOverColumnId,
  };
}
