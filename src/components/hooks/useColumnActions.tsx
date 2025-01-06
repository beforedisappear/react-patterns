import { useEffect, useState } from "react";
import { useColumnsApi } from "./columnActionContext";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

interface Column {
  id: string;
  title: string;
  order: number;
}

export const useColumnActions = (
  cards: Card[],
  setCards: React.Dispatch<React.SetStateAction<Card[]>>,
) => {
  const [columns, setColumns] = useState<Column[]>([]);
  const api = useColumnsApi();
  useEffect(() => {
    const getColumns = async () => {
      const data = await api.fetchColumns();
      setColumns(data);
    };
    getColumns();
  }, []);

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await api.createColumn(newColumn);
    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, order: number, title?: string) => {
    const updatedColumn = await api.updateColumn(id, order, title);
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string) => {
    await api.deleteColumn(id);
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    createColumn,
    updateColumn,
    deleteColumn,
    columns,
    setColumns,
  };
};
