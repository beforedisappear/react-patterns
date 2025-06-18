import { create } from "zustand";
import { createSelectorHooks } from "auto-zustand-selectors-hook";

interface AddColumnModalStore {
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
  order: number;
  setOrder: (order: number) => void;
}

export const useAddColumnModalStore = createSelectorHooks(
  create<AddColumnModalStore>()((set) => ({
    modalState: {
      isOpen: false,
      openModal: () => {},
      closeModal: () => {},
    },
    order: 0,
    setOrder: (order: number) => set({ order }),
    setModalState: (modalState: {
      isOpen: boolean;
      openModal: () => void;
      closeModal: () => void;
    }) => set({ modalState }),
  })),
);

export const { useModalState, useSetModalState, useOrder, useSetOrder } =
  useAddColumnModalStore;
