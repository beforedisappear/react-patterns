import { createSelectors } from '@/kernel/store';
import { TUser } from '@/kernel/user';

import { create } from 'zustand';

export type UsersState = {
  users: TUser[];
  setUsers: (users: TUser[] | ((users: TUser[]) => TUser[])) => void;
  addUser: (user: TUser) => void;
  updateUser: (user: TUser) => void;
  deleteUser: (id: string) => void;
};

const usersStoreBase = create<UsersState>((set) => ({
  users: [],

  setUsers: (arg) =>
    set((state) => {
      if (typeof arg === 'function') {
        return { ...state, users: [...arg(state.users)] };
      } else {
        return { ...state, users: [...arg] };
      }
    }),

  addUser: (user) =>
    set((state) => {
      return { ...state, users: [...state.users, user] };
    }),

  updateUser: (user) =>
    set((state) => {
      return {
        ...state,
        users: state.users.map((u) => (u.id === user.id ? user : u)),
      };
    }),

  deleteUser: (id) =>
    set((state) => {
      return {
        ...state,
        users: state.users.filter((user) => user.id !== id),
      };
    }),
}));

export const usersStore = createSelectors(usersStoreBase);
