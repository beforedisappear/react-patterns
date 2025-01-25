import { create } from "zustand";
import { ColumnType } from "../../shared/types";

interface ModalColumnState {
  isColumnModalOpen: boolean;
  editingColumn: ColumnType | null;
  columnTitle: string;
  toggleColumnModal: (value: boolean) => void;
  updateEditingColumn: (value: ColumnType | null) => void;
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
