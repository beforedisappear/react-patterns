import { create } from "zustand";
import { createSelectorHooks } from "auto-zustand-selectors-hook";
import type { Column } from "../../interfaces";

interface EditColumnModalStore {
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
  column: Column | null;
  setColumn: (column: Column | null) => void;
}

export const useEditColumnModalStore = createSelectorHooks(
  create<EditColumnModalStore>()((set) => ({
    modalState: {
      isOpen: false,
      openModal: () => {},
      closeModal: () => {},
    },
    column: null,
    setColumn: (column: Column | null) => set({ column }),
    setModalState: (modalState: {
      isOpen: boolean;
      openModal: () => void;
      closeModal: () => void;
    }) => set({ modalState }),
  })),
);

export const { useModalState, useSetModalState, useColumn, useSetColumn } =
  useEditColumnModalStore;
