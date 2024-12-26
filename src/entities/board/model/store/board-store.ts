import { create } from "zustand";
import { BoardStore } from "../../domain.ts";

export const useBoardStore = create<BoardStore>((setState, getState) => ({
  cards: [],
  columns: [],
  setCards: (cards) => {
    setState({
      cards,
    });
  },
  updateCard: (updatedCard) => {
    const { cards } = getState();

    setState({
      cards: cards.map((card) =>
        card.id === updatedCard.id ? updatedCard : card,
      ),
    });
  },
  updateColumn: (updatedColumn) => {
    const { columns } = getState();

    setState({
      columns: columns.map((col) =>
        col.id === updatedColumn.id ? updatedColumn : col,
      ),
    });
  },
  setColumns: (columns) => {
    setState({
      columns,
    });
  },
  getColumnsCount: () => {
    const { columns } = getState();

    return columns.length;
  },
  getCardsCountByColumnId: (columnId) => {
    const { cards } = getState();

    return cards.filter((card) => card.columnId === columnId).length;
  },
  addCard: (card) => {
    const { cards } = getState();

    setState({
      cards: [...cards, card],
    });
  },
  addColumn: (column) => {
    const { columns } = getState();

    setState({
      columns: [...columns, column],
    });
  },
  removeCardById: (cardId) => {
    const { cards } = getState();

    setState({
      cards: cards.filter((card) => card.id !== cardId),
    });
  },
  removeColumnById: (columnId) => {
    const { cards, columns } = getState();

    setState({
      cards: cards.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
      columns: columns.filter((col) => col.id !== columnId),
    });
  },
}));
