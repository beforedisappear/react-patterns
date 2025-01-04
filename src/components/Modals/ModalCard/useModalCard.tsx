import { create } from 'zustand'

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
  setIsCardModalOpen: (value: boolean) => void
  setEditingCard: (value: Card | null) => void;
  setColumnTitle: (value: string) => void;
  activeColumnId: string | null;
  setActiveColumnId: (value: string | null) => void;
  cardTitle: string;
  setCardTitle:  (value: string) => void;
  cardDescription: string;
  setCardDescription: (value: string) => void;
  cardColumnId: string;
  setCardColumnId: (value: string) => void;
}

export const useModalCard = create<ModalCardState>()((set) => ({
  isCardModalOpen: false,
  editingCard: null,
  columnTitle: "",
  activeColumnId: null,
  cardTitle: "",
  cardDescription: "",
  cardColumnId: "",
  setIsCardModalOpen: (value) =>
   set({ isCardModalOpen: value }),
  setEditingCard: (value) => set({ editingCard: value }),
  setColumnTitle: (value) => set({ columnTitle: value }),
  setActiveColumnId: (value) => set({ activeColumnId: value }),
  setCardTitle: (value) => set({ cardTitle: value }),
  setCardDescription: (value) => set({ cardDescription: value }),
  setCardColumnId: (value) => set({ cardColumnId: value }),
}))