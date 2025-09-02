import { useEffect, useState } from "react";
import { sortByOrder } from "../shared/helper.ts";
import { API_BASE_URL, IColumn } from "../features/todo/TodoList.tsx";

export const useColumns = (
  {
    deleteCard
  }:
  {
    deleteCard: (id: string) => void
  }) => {
  const [columns, setColumns] = useState<IColumn[]>([]);

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const sortedColumns = sortByOrder(columns);

  useEffect(() => {
    fetchColumns();
  }, []);

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    deleteCard(id);
  };

  return { columns, setColumns, sortedColumns, deleteColumn, createColumn, updateColumn };
}