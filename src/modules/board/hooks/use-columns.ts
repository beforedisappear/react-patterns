import { useEffect, useSyncExternalStore } from "react";
import { useColumnsApi } from "./columns-api-context";
import { Column } from "../types";

const columnsStore = {
  value: [] as Column[],
  listeners: [] as (() => void)[],

  getSnapshot: () => columnsStore.value,

  subscribe: (callback: () => void): (() => void) => {
    columnsStore.listeners.push(callback);
    return () => {
      columnsStore.listeners = columnsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setColumns: (columns: Column[]) => {
    columnsStore.value = columns;
    columnsStore.listeners.forEach((listener) => listener());
  },
};

export function useColumns({
  moveCardsToUnassignedColumn,
  shouldFetch = true,
}: {
  moveCardsToUnassignedColumn?: (columnId: string) => Promise<void>;
  shouldFetch?: boolean;
}) {
  const api = useColumnsApi();

  const columns = useSyncExternalStore(
    columnsStore.subscribe,
    columnsStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch) return;
    fetchColumns();
  }, [shouldFetch]);

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const fetchColumns = async () => {
    const data = await api.fetchColumns();
    const sortedColumns = sortByOrder(data);
    columnsStore.setColumns(sortedColumns);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await api.createColumn(newColumn);

    await fetchColumns();
  };

  const updateColumn = async ({ id, title, order }: Column) => {
    await api.updateColumn({ id, title, order });

    await fetchColumns();
  };

  const deleteColumn = async (id: string) => {
    await api.deleteColumn(id);
    await moveCardsToUnassignedColumn?.(id);
    await fetchColumns();
  };

  async function moveColumns(sourceColumnId: string, targetColumnId: string) {
    const sourceIndex = columns.findIndex((col) => col.id === sourceColumnId);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    await Promise.all(updatedColumns.map(api.updateColumn));
    await fetchColumns();
  }

  return {
    columns,
    createColumn,
    updateColumn,
    deleteColumn,
    moveColumns,
  };
}
