import { create } from 'zustand'

interface Column {
  id: string;
  title: string;
  order: number;
}




interface ModalColumnState {
  isColumnModalOpen: boolean;
  editingColumn: Column | null;
  columnTitle: string;
  setIsColumnModalOpen: (value: boolean) => void
  setEditingColumn: (value: Column | null) => void;
  setColumnTitle: (value: string) => void;
}

export const useModalColumn = create<ModalColumnState>()((set,get) => ({
  isColumnModalOpen: false,
  editingColumn: null,
  columnTitle: "",
  setIsColumnModalOpen: (value) =>
   set({ isColumnModalOpen: value }),
  setEditingColumn: (value) => set({ editingColumn: value }),
  setColumnTitle: (value) => set({ columnTitle: value }),
}))