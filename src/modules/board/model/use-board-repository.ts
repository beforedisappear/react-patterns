import { useEffect } from "react";

import {
  deleteApiCard,
  deleteApiColumn,
  getApiCards,
  getApiColumns,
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
    deleteCard,
    deleteColumn,
  };
};
