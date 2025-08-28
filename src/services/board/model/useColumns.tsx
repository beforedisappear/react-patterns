import { useEffect, useSyncExternalStore } from "react";

import { createStore } from "@/shared/store/createStore";

import { useBoardApi } from "./useBoardApi";
import { API_BASE_URL } from "@/shared/constants";

import type { Card, Column } from "@/kernel/board";

interface Props {
  setCards: (cards: Card[]) => void;
  cards: Card[];
  shouldFetch?: boolean;
}

const columnsStore = createStore<Column[]>([]);

export const useColumns = ({ setCards, cards, shouldFetch = true }: Props) => {
  const columns = useSyncExternalStore(
    columnsStore.subscribe,
    columnsStore.getSnapshot,
  );

  const api = useBoardApi();

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    columnsStore.setValue(data);
  };

  useEffect(() => {
    if (!shouldFetch || columns.length > 0) {
      return;
    }

    fetchColumns();
  }, [shouldFetch, columns.length]);

  const createColumn = async (title: string) => {
    const newColumn = { id: crypto.randomUUID(), title, order: columns.length };

    await api.createColumn(newColumn);

    columnsStore.setValue([...columns, newColumn]);
  };

  const updateColumn = async (column: Column) => {
    const updatedColumn = await api.updateColumn(column);

    columnsStore.setValue(
      columns.map((col) => (col.id === column.id ? updatedColumn : col)),
    );
  };

  const deleteColumn = async (id: string) => {
    await api.deleteColumn(id);
    columnsStore.setValue(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  const updateColumns = async (columns: Column[]) => {
    const columnPromises = columns.map((col) => updateColumn(col));

    await Promise.all(columnPromises);

    columnsStore.setValue(columns);
  };

  return {
    columns,
    // setColumns: columnsStore.setValue,
    createColumn,
    updateColumn,
    deleteColumn,
    updateColumns,
  };
};
