import { createSelectors } from '@/kernel/store';
import { TUser } from '@/kernel/user';

import { create } from 'zustand';

type EditUserModalState = {
  editingUser: TUser | null;
  open: boolean;
  setEditingUser: (user: TUser) => void;
  setOpen: (open: boolean) => void;
};

const editUserModalStoreBase = create<EditUserModalState>((set) => ({
  editingUser: null,
  open: false,
  setEditingUser: (user) => set({ editingUser: user }),
  setOpen: (open) => set({ open }),
}));

export const editUserModalStore = createSelectors(
  editUserModalStoreBase
);
