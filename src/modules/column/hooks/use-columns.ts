import { useEffect, useSyncExternalStore } from "react";
import { API_BASE_URL } from "@/shared/utils/constants";

export interface Column {
  id: string;
  title: string;
  order: number;
}

const columnsStore = {
  values: [] as Column[],
  getSnapshot() {
    return columnsStore.values;
  },

  listeners: [] as (() => void)[],
  subscribe(callback: () => void): () => void {
    columnsStore.listeners.push(callback);
    return () => {
      columnsStore.listeners = columnsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setColumns(columns: Column[]) {
    columnsStore.values = columns;
    columnsStore.listeners.forEach((listener) => listener());
  },
};

export function useColumns({ shouldFetch = true } = {}) {
  const columns = useSyncExternalStore(
    columnsStore.subscribe,
    columnsStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch) return;
    fetchColumns();
  }, [shouldFetch]);

  const fetchColumns = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/columns`);
      const data = await response.json();
      columnsStore.setColumns(data);
    } catch (error) {
      console.error("Error fetching columns:", error);
    }
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    columnsStore.setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    columnsStore.setColumns(
      columns.map((col) => (col.id === id ? updatedColumn : col)),
    );
  };

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    columnsStore.setColumns(columns.filter((col) => col.id !== id));
  };

  const reorderColumns = async (
    draggedColumnId: Column["id"],
    targetColumnId: Column["id"],
  ) => {
    const sourceIndex = columns.findIndex((col) => col.id === draggedColumnId);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    await Promise.all(
      updatedColumns.map((col) =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );

    columnsStore.setColumns(updatedColumns);
  };

  return {
    columns,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
  };
}
