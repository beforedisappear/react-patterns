import { useEffect, useState } from 'react';
import { useApiContext } from '../../shared/service/use-api-context';

export function useColumns() {
  const { columnApi } = useApiContext();
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    columnApi
      .getColumns()
      .then(data => setColumns(data))
      .catch(() => setColumns([]));
  }, [columnApi]);

  const createColumn = async (title: string) => {
    const newColumn = await columnApi.createColumn(title);
    setColumns([...columns, newColumn]);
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
    setColumns(columns.map(col => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string, updateCards: VoidFunction) => {
    await columnApi.deleteColumn(id);
    setColumns(columns.filter(col => col.id !== id));
    updateCards();
  };

  return {
    columns,
    setColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
