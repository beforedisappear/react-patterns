import { useEffect, useState } from "react";
import { useColumnsApi } from "./columnActionContext";

interface Column {
  id: string;
  title: string;
  order: number;
}

export const useColumnActions = () => {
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

  const updateColumns = async (updatedColumns: Column[]) => {
    await Promise.all(
      updatedColumns.map((col) => {
        api.updateColumn(col.id, col.order);
      }),
    );
    setColumns(updatedColumns);
  };

  const deleteColumn = async (id: string) => {
    await api.deleteColumn(id);
    setColumns(columns.filter((col) => col.id !== id));
  };

  return {
    createColumn,
    updateColumn,
    updateColumns,
    deleteColumn,
    columns,
    setColumns,
  };
};
