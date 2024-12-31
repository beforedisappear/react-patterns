import { useEffect, useState } from 'react';
import { Column } from '../model/types';
import { BoardService } from '../model/board.service';

export const useColumns = () => {
  const [columns, setColumns] = useState<Column[]>([]);

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await BoardService.createColumn(newColumn);

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await BoardService.updateColumn({
      id,
      title,
      order,
    });
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  useEffect(() => {
    BoardService.getColumns().then((res) => {
      setColumns(res);
    });
  }, []);

  return {
    columns,
    setColumns,
    createColumn,
    updateColumn,
  };
};
