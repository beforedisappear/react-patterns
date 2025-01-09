import { TCard } from '@/services/board';

import { createSelectors } from '@/shared/lib';

import { create } from 'zustand';

type CardModalState = {
  editModal: {
    editingCard: TCard | null;
    open: boolean;
    openChange: (open: boolean) => void;
    openModal: (card: TCard) => void;
  };
  addModal: {
    activeColumnId: string | null;
    open: boolean;
    openChange: (open: boolean) => void;
    openModal: (colId: string) => void;
  };
};

const cardModalStoreBase = create<CardModalState>((set) => ({
  editModal: {
    editingCard: null,
    open: false,
    openChange: (open) =>
      set((state) => ({
        ...state,
        editModal: { ...state.editModal, open },
      })),
    openModal: (card) =>
      set((state) => ({
        ...state,
        editModal: {
          ...state.editModal,
          open: true,
          editingCard: card,
        },
      })),
  },
  addModal: {
    activeColumnId: null,
    open: false,
    openChange: (open) =>
      set((state) => ({
        ...state,
        addModal: { ...state.addModal, open },
      })),
    openModal: (colId) =>
      set((state) => ({
        ...state,
        addModal: {
          ...state.addModal,
          open: true,
          activeColumnId: colId,
        },
      })),
  },
}));

export const cardModalStore = createSelectors(cardModalStoreBase);
