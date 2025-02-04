import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { Card, Column } from "../shared/types";
import { API_BASE_URL } from "../shared/consts";
import { sortByOrder } from "../shared/utils";

export function useColumns({
  cards,
  setCards,
}: {
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
}) {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    fetchColumns();
  }, []);

  const sortedColumns = sortByOrder(columns);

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

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    columns,
    setColumns,
    sortedColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
