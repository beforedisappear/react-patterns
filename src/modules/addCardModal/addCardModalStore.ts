import { create } from "zustand";
import { createSelectorHooks } from "auto-zustand-selectors-hook";
import { Card } from "../../interfaces";
interface AddCardModalStore {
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
  columnId: Card["columnId"] | null;
  setColumnId: (columnId: Card["columnId"] | null) => void;
}

export const useAddCardModalStore = createSelectorHooks(
  create<AddCardModalStore>()((set) => ({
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
    columnId: null,
    setColumnId: (columnId: Card["columnId"] | null) => set({ columnId }),
  })),
);

export const { useModalState, useSetModalState, useColumnId, useSetColumnId } =
  useAddCardModalStore;
