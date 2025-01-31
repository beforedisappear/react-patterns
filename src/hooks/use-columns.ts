import { useEffect, useState } from "react";
import { Card } from "./use-cards";
import { useColumnsApi } from "./columns-api-context";

export interface Column {
  id: string;
  title: string;
  order: number;
}

export const useColumns = (
  deleteCardsByColumnId: (columnId: Card["columnId"]) => void,
) => {
  useEffect(() => {
    fetchColumns();
  }, []);

  const [columns, setColumns] = useState<Column[]>([]);
  const api = useColumnsApi();

  const fetchColumns = async () => {
    const data = await api.fetchColumns();
    setColumns(data);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    api.createColumn(newColumn);
    fetchColumns();
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    api.updateColumn(id, title, order);
    fetchColumns();
  };

  const deleteColumn = async (id: string) => {
    api.deleteColumn(id);
    fetchColumns();
    deleteCardsByColumnId(id);
  };

  const moveColumn = async (
    draggedColumnId: Column["id"],
    targetColumnId: Column["id"],
  ) => {
    const sourceIndex = columns.findIndex((col) => col.id === draggedColumnId);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);
    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);

    // Update all columns in the backend
    await Promise.all(
      updatedColumns.map((col) => api.moveColumn(col.id, col.order)),
    );
  };

  return {
    columns,
    deleteColumn,
    updateColumn,
    createColumn,
    moveColumn,
  };
};
