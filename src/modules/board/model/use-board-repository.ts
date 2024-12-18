import { useEffect } from "react";

import {
  deleteApiCard,
  deleteApiColumn,
  getApiCards,
  getApiColumns,
  patchApiColumn,
  postApiCards,
} from "../../../shared/api";
import { Store } from "../../../shared/store";

export const useBoardRepository = ({
  cards,
  setCards,
  setColumns,
  columns,
}: Store) => {
  const fetchColumns = async () => {
    setColumns(await getApiColumns());
  };

  const fetchCards = async () => {
    setCards(await getApiCards());
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await postApiCards(newColumn);

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await patchApiColumn(id, {
      title,
      order,
    });
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (columnId: string) => {
    await deleteApiColumn(columnId);
    setColumns(columns.filter((col) => col.id !== columnId));
    setCards(
      cards.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
    );
  };

  const deleteCard = async (cardId: string) => {
    await deleteApiCard(cardId);
    setCards(cards.filter((card) => card.id !== cardId));
  };

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

  return {
    cards,
    columns,
    setCards,
    setColumns,
    createColumn,
    deleteCard,
    deleteColumn,
    updateColumn,
  };
};
