import { useEffect, useState } from "react";
import { Column } from "../types";
import { useAPIContext } from "../context/use-api-context";

export function useColumns() {
  const { column } = useAPIContext();
  const [columns, setColumns] = useState<Column[]>([]);

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await column.createColumn(newColumn);
    setColumns((prev) => [...prev, newColumn]);
  };

  const updateColumn = async (id: string, title?: string, order?: number) => {
    const updatedColumn = await column.updateColumn(id, title, order);
    setColumns((prev) =>
      prev.map((col) => (col.id === id ? updatedColumn : col)),
    );
  };

  const updateAllColumn = async (updatedColumns: Column[]) => {
    await column.updateAllColumn(updatedColumns);
    setColumns(updatedColumns);
  };

  const deleteColumn = async (id: string) => {
    await column.deleteColumn(id);
    setColumns((prev) => prev.filter((col) => col.id !== id));
  };

  useEffect(() => {
    const getColumns = async () => {
      const columns = await column.getColumns();
      setColumns(columns);
    };

    getColumns();
  }, [column]);

  return {
    columns,
    createColumn,
    updateColumn,
    updateAllColumn,
    deleteColumn,
  };
}
