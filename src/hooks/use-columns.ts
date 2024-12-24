import { useEffect, useState } from "react";
import { API_BASE_URL } from "../constants";
import { Card } from ".";

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type CreateColumnFn = (title: string) => Promise<void>;

export type UpdateColumnFn = (
  id: string,
  title: string,
  order: number,
) => Promise<void>;

export type DeleteColumnFn = (id: string) => Promise<void>;

export function useColumns(
  cards: Card[],
  setCards: (value: Card[]) => void,
): {
  columns: Column[];
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
  createColumn: CreateColumnFn;
  updateColumn: UpdateColumnFn;
  deleteColumn: DeleteColumnFn;
} {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    const fetchColumns = async () => {
      const response = await fetch(`${API_BASE_URL}/columns`);
      const data = await response.json();
      setColumns(data);
    };

    fetchColumns();
  }, []);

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

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  return { columns, setColumns, createColumn, updateColumn, deleteColumn };
}
