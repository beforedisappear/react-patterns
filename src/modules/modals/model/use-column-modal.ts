import { create } from "zustand";
import { Column } from "../../../App";

interface ColumnModalState {
  isOpen: boolean;
  columnTitle: string;
  editingColumn: Column | null;
  setIsOpen: (isOpen: boolean) => void;
  setColumnTitle: (title: string) => void;
  setEditingColumn: (column: Column | null) => void;
}

export const useColumnModal = create<ColumnModalState>((set) => ({
  isOpen: false,
  columnTitle: "",
  editingColumn: null,
  setIsOpen: (isOpen) => set({ isOpen }),
  setColumnTitle: (columnTitle) => set({ columnTitle }),
  setEditingColumn: (editingColumn) => set({ editingColumn }),
}));
