import { TUser } from '@/kernel/user';

import { createContext, useContext } from 'react';

export type UsersListModalsContext = {
  openCreateUserModal: () => void;
  openEditUserModal: (user: TUser) => void;
};

export const usersListModalsContext =
  createContext<UsersListModalsContext | null>(null);

export const useUsersListModalsContext = () => {
  const context = useContext(usersListModalsContext);

  if (!context) {
    throw new Error('no usersListmodalsContext');
  }

  return context;
};
