import { useEffect, useSyncExternalStore } from 'react';
import { useApiContext } from '../../shared/service/use-api-context';
import { createGlobalStore } from '@/shared/store/createGlobalStore';

const columnsStore = createGlobalStore<Column[]>([]);;

export function useColumns({ shouldFetch = true } = {}) {
  const { columnApi } = useApiContext();
  const columns = useSyncExternalStore(columnsStore.subscribe, columnsStore.getSnapshot);

  useEffect(() => {
    if (shouldFetch) {
      columnApi
        .getColumns()
        .then(data => columnsStore.set(data))
        .catch(() => columnsStore.set([]));
    }
  }, [columnApi, shouldFetch]);

  const createColumn = async (title: string) => {
    const newColumn = await columnApi.createColumn(title);
    columnsStore.set([...columns, newColumn]);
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
    columnsStore.set(columns.map(col => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string, updateCards: VoidFunction) => {
    await columnApi.deleteColumn(id);
    columnsStore.set(columns.filter(col => col.id !== id));
    updateCards();
  };

  return {
    columns,
    setColumns: columnsStore.set,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
