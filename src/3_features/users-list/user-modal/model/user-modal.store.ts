import { TUser } from '@/services/user';

import { createSelectors } from '@/shared/lib';

import { create } from 'zustand';

type UserModalState = {
  addUserModal: {
    open: boolean;
    openChange: (open: boolean) => void;
    openModal: () => void;
  };
  editUserModal: {
    editingUser: TUser | null;
    open: boolean;
    openModal: (user: TUser) => void;
    openChange: (open: boolean) => void;
  };
};

const userModalStoreBase = create<UserModalState>((set) => ({
  addUserModal: {
    open: false,
    openModal: () =>
      set((state) => ({
        ...state,
        addUserModal: { ...state.addUserModal, open: true },
      })),
    openChange: (open) =>
      set((state) => ({
        ...state,
        addUserModal: { ...state.addUserModal, open },
      })),
  },
  editUserModal: {
    editingUser: null,
    open: false,
    openModal: (user) =>
      set((state) => ({
        ...state,
        editUserModal: { ...state.editUserModal, editingUser: user, open: true },
      })),
    openChange: (open) =>
      set((state) => ({
        ...state,
        editUserModal: { ...state.editUserModal, open },
      })),
  },
}));

export const userModalStore = createSelectors(userModalStoreBase);
