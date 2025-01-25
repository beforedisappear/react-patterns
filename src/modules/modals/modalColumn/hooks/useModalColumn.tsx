import { create } from "zustand";

interface Column {
  id: string;
  title: string;
  order: number;
}

interface ModalColumnState {
  isColumnModalOpen: boolean;
  editingColumn: Column | null;
  columnTitle: string;
  toggleColumnModal: (value: boolean) => void;
  updateEditingColumn: (value: Column | null) => void;
  updateColumnTitle: (value: string) => void;
}

export const useModalColumn = create<ModalColumnState>()((set) => ({
  isColumnModalOpen: false,
  editingColumn: null,
  columnTitle: "",
  toggleColumnModal: (value) => set({ isColumnModalOpen: value }),
  updateEditingColumn: (value) => set({ editingColumn: value }),
  updateColumnTitle: (value) => set({ columnTitle: value }),
}));
