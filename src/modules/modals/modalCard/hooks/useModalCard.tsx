import { create } from "zustand";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

interface ModalCardState {
  isCardModalOpen: boolean;
  editingCard: Card | null;
  columnTitle: string;
  toggleCardModal: (value: boolean) => void;
  updateEditingCard: (value: Card | null) => void;
  updateColumnTitle: (value: string) => void;
  activeColumnId: string | null;
  updateActiveColumnId: (value: string | null) => void;
  cardTitle: string;
  updateCardTitle: (value: string) => void;
  cardDescription: string;
  updateCardDescription: (value: string) => void;
  cardColumnId: string;
  updateCardColumnId: (value: string) => void;
}

export const useModalCard = create<ModalCardState>()((set) => ({
  isCardModalOpen: false,
  editingCard: null,
  columnTitle: "",
  activeColumnId: null,
  cardTitle: "",
  cardDescription: "",
  cardColumnId: "",
  toggleCardModal: (value) => set({ isCardModalOpen: value }),
  updateEditingCard: (value) => set({ editingCard: value }),
  updateColumnTitle: (value) => set({ columnTitle: value }),
  updateActiveColumnId: (value) => set({ activeColumnId: value }),
  updateCardTitle: (value) => set({ cardTitle: value }),
  updateCardDescription: (value) => set({ cardDescription: value }),
  // setCardColumnId: (value) => set({ cardColumnId: value }),
  updateCardColumnId: (value) => set({ cardColumnId: value }),
  // updateEditingColumn: (value) => set({ editingColumn: value }),
  // updateColumnTitle: (value) => set({ columnTitle: value }),
}));
