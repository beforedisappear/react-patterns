import { useEffect, useState } from "react";

import {
  deleteApiCard,
  deleteApiColumn,
  getApiCards,
  getApiColumns,
  patchApiCard,
  patchApiColumn,
  postApiCard,
  postApiCards,
} from "../../../shared/api";

import { Card, Column } from "../domain.ts";

export const useBoardRepository = () => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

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

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await postApiCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await patchApiCard(id, {
      title,
      description,
      columnId,
      order,
    });
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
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
    createCard,
    createColumn,
    deleteCard,
    deleteColumn,
    updateCard,
    updateColumn,
  };
};
