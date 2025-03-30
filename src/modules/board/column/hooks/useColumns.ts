import { useEffect, useSyncExternalStore } from 'react';
import { useApiContext } from '../../../../shared/service/use-api-context';

const columnsStore = {
  value: [] as Column[],

  listeners: [] as (() => void)[],
  getSnapshot: () => {
    return columnsStore.value;
  },
  subscribe: (callback: () => void): (() => void) => {
    columnsStore.listeners.push(callback);
    return () => {
      columnsStore.listeners = columnsStore.listeners.filter(listener => listener !== callback);
    };
  },

  setColumns: (columns: Column[]) => {
    columnsStore.value = columns;
    columnsStore.listeners.forEach(listener => listener());
  },
};

export function useColumns({ shouldFetch = true } = {}) {
  const { columnApi } = useApiContext();
  const columns = useSyncExternalStore(columnsStore.subscribe, columnsStore.getSnapshot);

  useEffect(() => {
    if (shouldFetch) {
      columnApi
        .getColumns()
        .then(data => columnsStore.setColumns(data))
        .catch(() => columnsStore.setColumns([]));
    }
  }, [columnApi, shouldFetch]);

  const createColumn = async (title: string) => {
    const newColumn = await columnApi.createColumn(title);
    columnsStore.setColumns([...columns, newColumn]);
  };

  const updateColumn = async ({
    id,
    order,
    title,
  }: {
    id: string;
    title: string;
    order: number;
  }) => {
    const updatedColumn = await columnApi.updateColumn({ id, title, order });
    columnsStore.setColumns(columns.map(col => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string, updateCards: VoidFunction) => {
    await columnApi.deleteColumn(id);
    columnsStore.setColumns(columns.filter(col => col.id !== id));
    updateCards();
  };

  return {
    columns,
    setColumns: columnsStore.setColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
