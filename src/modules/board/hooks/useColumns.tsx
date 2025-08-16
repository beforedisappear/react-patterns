import { useEffect, useSyncExternalStore } from "react";
import { Card, Column } from "@/interfaces/board";
import { API_BASE_URL } from "@/constants";

interface Props {
  setCards: (cards: Card[]) => void;
  cards: Card[];
  shouldFetch?: boolean;
}

const columnsStore = {
  value: [] as Column[],
  getSnapshot: () => columnsStore.value,
  setColumns: (value: Column[] | ((prevColumns: Column[]) => Column[])) => {
    const newValue =
      typeof value === "function" ? value(columnsStore.value) : value;
    columnsStore.value = newValue;
    columnsStore.listeners.forEach((listener) => listener());
  },
  subscribe: (callback: () => void) => {
    columnsStore.listeners.push(callback);
    return () => {
      columnsStore.listeners = columnsStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },
  listeners: [] as (() => void)[],
};

export const useColumns = ({ setCards, cards, shouldFetch = true }: Props) => {
  const columns = useSyncExternalStore(
    columnsStore.subscribe,
    columnsStore.getSnapshot,
  );

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    columnsStore.setColumns(data);
  };

  useEffect(() => {
    if (!shouldFetch || columns.length > 0) {
      return;
    }

    fetchColumns();
  }, [shouldFetch, columns.length]);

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

    columnsStore.setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    columnsStore.setColumns(
      columns.map((col) => (col.id === id ? updatedColumn : col)),
    );
  };

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    columnsStore.setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    columns,
    createColumn,
    updateColumn,
    deleteColumn,
    setColumns: columnsStore.setColumns,
  };
};
