import { useColumnApiContext } from "@/hooks/columns-api-context";
import { Column } from "@/interfaces/todolist";
import { useCallback, useEffect, useSyncExternalStore } from "react";

const columnsStore = {
  value: [] as Column[],
  listeners: [] as (() => void)[],
  subscribe: (callback: () => void): (() => void) => {
    columnsStore.listeners.push(callback);

    return () => {
      columnsStore.listeners = columnsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },
  getSnapshot: () => {
    return columnsStore.value;
  },
  setColumns: (columns: Column[]) => {
    columnsStore.value = columns;
    columnsStore.listeners.forEach((listener) => listener());
  },
};

export function useColumns({ shouldFetch }: { shouldFetch: boolean }) {
  const columns = useSyncExternalStore(
    columnsStore.subscribe,
    columnsStore.getSnapshot,
  );
  const api = useColumnApiContext();

  const fetchColumns = useCallback(async () => {
    const data = await api.fetchColumns();
    columnsStore.setColumns(data);
  }, [api]);

  useEffect(() => {
    if (!shouldFetch) {
      return;
    }
    fetchColumns();
  }, [fetchColumns, shouldFetch]);

  const addColumn = async (column: Column) => {
    try {
      await api.addColumn(column);
      columnsStore.setColumns([...columns, column]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteColumn = async (columnId: string) => {
    try {
      await api.deleteColumn(columnId);

      columnsStore.setColumns((prev) => [
        ...prev.filter((column) => column.id !== columnId),
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const updateColumn = async (column: Column) => {
    const updatedColumn: Column = await api.updateColumn(column);

    columnsStore.setColumns(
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
