import { BoardService } from '../board.api';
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

  const reorderColumns = async ({
    sourceIndex,
    targetIndex,
  }: {
    sourceIndex: number;
    targetIndex: number;
  }) => {
    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    await Promise.all(updatedColumns.map((col) => BoardService.updateColumn(col)));
  };

  useEffect(() => {
    if (shouldFetch)
      BoardService.getColumns().then((res) => {
        setColumns(res);
      });
  }, []);

  return {
    columns,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
  };
};
