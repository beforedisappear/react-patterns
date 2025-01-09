import { TColumn } from '@/services/board';

import { createSelectors } from '@/shared/lib';

import { create } from 'zustand';

type ColumnModalState = {
  editModal: {
    editingColumn: TColumn | null;
    open: boolean;
    openChange: (open: boolean) => void;
    openModal: (column: TColumn) => void;
  };
  addModal: {
    open: boolean;
    openChange: (open: boolean) => void;
    openModal: () => void;
  };
};

const columnModalStoreBase = create<ColumnModalState>((set) => ({
  addModal: {
    open: false,
    openChange: (open) =>
      set((state) => ({
        ...state,
        addModal: { ...state.addModal, open },
      })),
    openModal: () =>
      set((state) => ({
        ...state,
        addModal: { ...state.addModal, open: true },
      })),
  },
  editModal: {
    editingColumn: null,
    open: false,
    openChange: (open) =>
      set((state) => ({
        ...state,
        editModal: { ...state.editModal, open },
      })),
    openModal: (column) =>
      set((state) => ({
        ...state,
        editModal: {
          ...state.editModal,
          open: true,
          editingColumn: column,
        },
      })),
  },
}));

export const columnModalStore = createSelectors(columnModalStoreBase);
