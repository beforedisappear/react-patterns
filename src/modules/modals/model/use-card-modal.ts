import { create } from "zustand";
import { Card } from "../../../App";

interface CardModalState {
  isOpen: boolean;
  cardTitle: string;
  cardDescription: string;
  cardColumnId: string;
  editingCard: Card | null;
  setIsOpen: (isOpen: boolean) => void;
  setCardTitle: (title: string) => void;
  setCardDescription: (description: string) => void;
  setCardColumnId: (columnId: string) => void;
  setEditingCard: (card: Card | null) => void;
}

export const useCardModal = create<CardModalState>((set) => ({
  isOpen: false,
  cardTitle: "",
  cardDescription: "",
  cardColumnId: "",
  editingCard: null,
  setIsOpen: (isOpen) => set({ isOpen }),
  setCardTitle: (title) => set({ cardTitle: title }),
  setCardDescription: (description) => set({ cardDescription: description }),
  setCardColumnId: (columnId) => set({ cardColumnId: columnId }),
  setEditingCard: (card) => set({ editingCard: card }),
}));
