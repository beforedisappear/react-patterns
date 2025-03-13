import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type ModalId =
  | "addColumn"
  | "editColumn"
  | "addCard"
  | "editCard"
  | "user";

type State = {
  isOpen: boolean;
  modals: Record<ModalId, boolean>;
};

type Action = {
  toggleModal: (id: ModalId) => void;
};

export const useModalStore = create<State & Action>()(
  devtools((set) => ({
    isOpen: false,
    modals: {},
    toggleModal: (id) =>
      set((state) => ({
        modals: { ...state.modals, [id]: !state.modals[id] },
      })),
  })),
);
