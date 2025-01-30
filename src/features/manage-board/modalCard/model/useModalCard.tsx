import { create } from "zustand";
import { CardType } from "../../shared/types";

interface ModalCardState {
  isCardModalOpen: boolean;
  editingCard: CardType | null;
  columnTitle: string;
  toggleCardModal: (value: boolean) => void;
  updateEditingCard: (value: CardType | null) => void;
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
  updateCardColumnId: (value) => set({ cardColumnId: value }),
}));
