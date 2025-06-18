import { create } from "zustand";
import { Card } from "../../interfaces";
import { createSelectorHooks } from "auto-zustand-selectors-hook";

interface EditCardModalStore {
  card: Card | null;
  setCard: (card: Card | null) => void;
  modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  };
  setModalState: (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => void;
}

export const useEditCardModalStore = createSelectorHooks(
  create<EditCardModalStore>()((set) => ({
    card: null,
    setCard: (card: Card | null) => set({ card }),
    modalState: {
      isOpen: false,
      openModal: () => {},
      closeModal: () => {},
    },
    setModalState: (modalState: {
      isOpen: boolean;
      openModal: () => void;
      closeModal: () => void;
    }) => set({ modalState }),
  })),
);
export const { useCard, useSetCard, useModalState, useSetModalState } =
  useEditCardModalStore;
