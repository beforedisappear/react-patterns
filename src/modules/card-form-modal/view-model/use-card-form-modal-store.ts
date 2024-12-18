import { create } from "zustand";
import { Card } from "../domain.ts";

export const useCardFormModalStore = create<{
  isCardModalOpen: boolean;
  editingCard: Card | null;
  activeColumnId: string | null;
  setIsCardModalOpen: (isCardModalOpen: boolean) => void;
  setEditingCard: (editingCard: Card | null) => void;
  setActiveColumnId: (activeColumnId: string | null) => void;
  onClose: () => void;
}>((set) => ({
  isCardModalOpen: false,
  editingCard: null,
  activeColumnId: null,
  setIsCardModalOpen: (isCardModalOpen: boolean) => {
    set({ isCardModalOpen });
  },
  setEditingCard: (editingCard: Card | null) => {
    set({
      editingCard,
    });
  },
  setActiveColumnId: (activeColumnId: string | null) => {
    set({
      activeColumnId,
    });
  },
  onClose: () => {
    set({
      isCardModalOpen: false,
      editingCard: null,
      activeColumnId: null,
    });
  },
}));
