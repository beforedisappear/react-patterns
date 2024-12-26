import { create } from "zustand";
import { Column } from "../domain.ts";

export const useColumnFormModalStore = create<{
  isColumnModalOpen: boolean;
  editingColumn: Column | null;
  onClose: () => void;
  setIsColumnModalOpen: (isColumnModalOpen: boolean) => void;
  setEditingColumn: (editingColumn: Column | null) => void;
}>((set) => ({
  isColumnModalOpen: false,
  setIsColumnModalOpen: (isColumnModalOpen: boolean) => {
    set({
      isColumnModalOpen,
    });
  },
  editingColumn: null,
  setEditingColumn: (editingColumn: Column | null) => {
    set({
      editingColumn,
    });
  },
  onClose: () => {
    set({
      editingColumn: null,
      isColumnModalOpen: false,
    });
  },
}));
