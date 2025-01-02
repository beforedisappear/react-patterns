import { create } from "zustand";
import { addItem, removeItemById, updateItemById } from "@/shared/lib/items";
import { Card, Column } from "../domain";

type BoardStore = {
  cards: Card[];
  columns: Column[];
  setCards: (cards: Card[]) => void;
  updateCard: (card: Card) => void;
  updateColumn: (column: Column) => void;
  setColumns: (columns: Column[]) => void;
  getCardsCountByColumnId: (columnId: string) => number;
  getColumnsCount: () => number;
  addCard: (card: Card) => void;
  addColumn: (column: Column) => void;
  removeCardById: (cardId: string) => void;
  removeColumnById: (columnId: string) => void;
};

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
      cards: updateItemById({
        items: cards,
        updateItem: updatedCard,
        id: updatedCard.id,
      }),
    });
  },
  updateColumn: (updatedColumn) => {
    const { columns } = getState();

    setState({
      columns: updateItemById({
        items: columns,
        updateItem: updatedColumn,
        id: updatedColumn.id,
      }),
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
      cards: addItem({ items: cards, item: card }),
    });
  },
  addColumn: (column) => {
    const { columns } = getState();

    setState({
      columns: addItem({ items: columns, item: column }),
    });
  },
  removeCardById: (cardId) => {
    const { cards } = getState();

    setState({
      cards: removeItemById({ items: cards, id: cardId }),
    });
  },
  removeColumnById: (columnId) => {
    const { cards, columns } = getState();

    setState({
      cards: updateItemById({
        items: cards,
        id: columnId,
        idKey: "columnId",
        updateItem: (card) => ({ ...card, columnId: null }),
      }),
      columns: removeItemById({ items: columns, id: columnId }),
    });
  },
}));
