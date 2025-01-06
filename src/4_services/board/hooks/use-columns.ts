import { BoardService } from '../board.service';
import { boardStore } from '../board.store';
import { useEffect } from 'react';

export const useColumns = ({ shouldFetch }: { shouldFetch: boolean }) => {
  const columns = boardStore.use.columns();
  const setColumns = boardStore.use.setColumns();
  const deleteColumnFromStore = boardStore.use.deleteColumn();
  const addColumnToStore = boardStore.use.addColumn();
  const updateColumnInStore = boardStore.use.updateColumn();

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await BoardService.createColumn(newColumn);

    addColumnToStore(newColumn);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await BoardService.updateColumn({
      id,
      title,
      order,
    });

    updateColumnInStore(updatedColumn);
  };

  const deleteColumn = async (id: string) => {
    await BoardService.deleteColumn(id);
    deleteColumnFromStore(id);
  };

  useEffect(() => {
    if (shouldFetch)
      BoardService.getColumns().then((res) => {
        setColumns(res);
      });
  }, []);

  return {
    columns,
    setColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
};
