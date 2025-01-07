import { createSelectors } from '@/kernel/store';

import { create } from 'zustand';

type AddUserModalState = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const addUserModalStoreBase = create<AddUserModalState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));

export const addUserModalStore = createSelectors(
  addUserModalStoreBase
);
