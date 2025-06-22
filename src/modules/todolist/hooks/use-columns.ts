import { useCallback, useEffect, useState } from "react";
import { Column } from "../../hooks/types";
import { useColumnApiContext } from "../../hooks/columns-api-context";

export function useColumns() {
  const [columns, setColumns] = useState<Column[]>([]);
  const api = useColumnApiContext();

  const fetchColumns = useCallback(async () => {
    const data = await api.fetchColumns();
    setColumns(data);
  }, [api]);

  useEffect(() => {
    fetchColumns();
  }, [fetchColumns]);

  const addColumn = async (column: Column) => {
    try {
      await api.addColumn(column);
      setColumns([...columns, column]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteColumn = async (columnId: string) => {
    try {
      await api.deleteColumn(columnId);

      setColumns((prev) => [
        ...prev.filter((column) => column.id !== columnId),
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const updateColumn = async (column: Column) => {
    const updatedColumn: Column = await api.updateColumn(column);

    setColumns(
      columns.map((col) => (col.id === updatedColumn.id ? updatedColumn : col)),
    );
  };

  const moveColumn = async (
    draggedColumnId: string,
    targetColumnId: string,
  ) => {
    const sourceIndex = columns.findIndex((col) => col.id === draggedColumnId);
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

    // Update all columns in the backend
    await Promise.all(updatedColumns.map((col) => api.updateColumn(col)));
  };

  return {
    columns,
    addColumn,
    deleteColumn,
    updateColumn,
    moveColumn,
  };
}
