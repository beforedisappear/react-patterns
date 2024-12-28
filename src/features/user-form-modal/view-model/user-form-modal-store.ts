import { create } from "zustand";
import { User } from "../domain.ts";

export const useUserFormModalStore = create<{
  isUserModalOpen: boolean;
  editingUser: User | null;
  onClose: () => void;
  setIsUserModalOpen: (isUserModalOpen: boolean) => void;
  setEditingUser: (editingUser: User | null) => void;
}>((set) => ({
  isUserModalOpen: false,
  setIsUserModalOpen: (isUserModalOpen) => {
    set({
      isUserModalOpen,
    });
  },
  editingUser: null,
  setEditingUser: (editingUser) => {
    set({
      editingUser,
    });
  },
  onClose: () => {
    set({
      editingUser: null,
      isUserModalOpen: false,
    });
  },
}));
