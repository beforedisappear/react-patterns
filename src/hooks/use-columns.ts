import { useEffect, useState } from "react";
import { Column } from "./types";

const API_BASE_URL = "http://localhost:3001";

export function useColumns() {
  const [columns, setColumns] = useState<Column[]>([]);

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  useEffect(() => {
    fetchColumns();
  }, []);

  const addColumn = async (column: Column) => {
    try {
      await fetch(`${API_BASE_URL}/columns`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(column),
      });
      setColumns([...columns, column]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteColumn = async (columnId: string) => {
    try {
      await fetch(`${API_BASE_URL}/columns/${columnId}`, { method: "DELETE" });
      setColumns((prev) => [
        ...prev.filter((column) => column.id !== columnId),
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const updateColumn = async (column: Column) => {
    const response = await fetch(`${API_BASE_URL}/columns/${column.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: column.title, order: column.order }),
    });

    const updatedColumn: Column = await response.json();

    setColumns(
      columns.map((col) => (col.id === updatedColumn.id ? updatedColumn : col)),
    );
  };

  const moveColumn = async (
    draggedColumnId: string,
    targetColumnId: string,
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
      updatedColumns.map((col) =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );
  };

  return {
    columns,
    addColumn,
    deleteColumn,
    updateColumn,
    moveColumn,
  };
}
