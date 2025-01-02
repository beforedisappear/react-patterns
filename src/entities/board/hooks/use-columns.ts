import { BoardService } from '../model/board.service';
import { Card, Column } from '../model/types';
import { useEffect, useState } from 'react';

export const useColumns = ({
  setCards,
}: {
  setCards: (cards: Card[] | ((prevCards: Card[]) => Card[])) => void;
}) => {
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

  const deleteColumn = async (id: string) => {
    await BoardService.deleteColumn(id);
    setColumns(columns.filter((col) => col.id !== id));
    setCards((cards) =>
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card
      )
    );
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
    deleteColumn,
  };
};
