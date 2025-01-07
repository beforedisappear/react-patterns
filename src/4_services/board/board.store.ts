import { TCard, TColumn } from '@/kernel/board';
import { createSelectors } from '@/kernel/store';

import { create } from 'zustand';

export type BoardStore = {
  cards: TCard[];
  setCards: (c: TCard[] | ((c: TCard[]) => TCard[])) => void;
  addCard: (c: TCard) => void;
  updateCard: (c: TCard) => void;
  deleteCard: (id: string) => void;

  columns: TColumn[];
  setColumns: (c: TColumn[]) => void;
  deleteColumn: (id: string) => void;
  addColumn: (c: TColumn) => void;
  updateColumn: (c: TColumn) => void;
};

const boardStoreBase = create<BoardStore>((set) => ({
  cards: [],
  columns: [],
  setCards: (arg) =>
    set((state) => {
      if (typeof arg === 'function') {
        return { ...state, cards: [...arg(state.cards)] };
      } else {
        return { ...state, cards: [...arg] };
      }
    }),
  addCard: (c) =>
    set((state) => {
      return { ...state, cards: [...state.cards, c] };
    }),
  updateCard: (c) =>
    set((state) => {
      return {
        ...state,
        cards: [
          ...state.cards.map((card) => (card.id === c.id ? c : card)),
        ],
      };
    }),
  deleteCard: (id) =>
    set((state) => {
      return {
        ...state,
        cards: [...state.cards.filter((card) => card.id !== id)],
      };
    }),
  setColumns: (c) => set({ columns: c }),
  addColumn: (c) =>
    set((state) => {
      return { ...state, columns: [...state.columns, c] };
    }),
  updateColumn: (c) =>
    set((state) => {
      return {
        ...state,
        columns: [
          ...state.columns.map((col) => (col.id === c.id ? c : col)),
        ],
      };
    }),
  deleteColumn: (id) =>
    set((state) => {
      return {
        ...state,
        columns: [...state.columns.filter((col) => col.id !== id)],
        cards: [
          ...state.cards.map((card) =>
            card.columnId === id ? { ...card, columnId: null } : card
          ),
        ],
      };
    }),
}));

export const boardStore = createSelectors(boardStoreBase);
