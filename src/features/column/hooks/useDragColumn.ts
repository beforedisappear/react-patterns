import { useState } from 'react';
import { API_BASE_URL } from '../../../shared/config/api';
import { useColumns } from '@/services/useColumns';

export function useDragColumn() {
  const { columns, setColumns } = useColumns({ shouldFetch: false });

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
    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex(col => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex(col => col.id === targetColumnId);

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
      updatedColumns.map(col =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );
  };

  return {
    onColumnDragStart,
    onColumnDragOver,
    onColumnDrop,
    draggedColumn,
    setDraggedColumn,
    dragOverColumnId,
    setDragOverColumnId,
  };
}
