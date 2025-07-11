import {
  useEffect,
  useState,
  useCallback,
  type Dispatch,
  type SetStateAction,
} from "react";
import { sortByOrder } from "@/shared";
import { useColumnsAPI } from "./columns-api-context";

import type { Card } from "@/interfaces/card-modal-events";
import type { Column } from "@/interfaces/column-modal-events";

export function useColumns({
  cards,
  setCards,
}: {
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
}) {
  const [columns, setColumns] = useState<Column[]>([]);
  const api = useColumnsAPI();

  const sortedColumns = sortByOrder(columns);

  const fetchColumns = useCallback(async () => {
    const data = await api.fetchColumns();
    setColumns(data);
  }, [api]);

  useEffect(() => {
    fetchColumns();
  }, [fetchColumns]);

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await api.createColumn(newColumn);

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await api.updateColumn({ id, title, order });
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
    columns,
    setColumns,
    sortedColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
