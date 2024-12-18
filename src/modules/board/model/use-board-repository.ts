import { useEffect, useState } from "react";

import { apiClient } from "../../../shared/api";

import { Card, Column } from "../domain.ts";

export const useBoardRepository = () => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  const fetchColumns = async () => {
    const data = await apiClient.get(`/columns`);
    setColumns(data);
  };

  const fetchCards = async () => {
    const data = await apiClient.get(`/cards`);
    setCards(data);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await apiClient.post(`/columns`, newColumn);

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await apiClient.patch(`/columns/${id}`, {
      title,
      order,
    });
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string) => {
    await apiClient.delete(`/columns/${id}`);
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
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

    await apiClient.post(`/cards`, newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await apiClient.patch(`/cards/${id}`, {
      title,
      description,
      columnId,
      order,
    });
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await apiClient.delete(`/cards/${id}`);
    setCards(cards.filter((card) => card.id !== id));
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
