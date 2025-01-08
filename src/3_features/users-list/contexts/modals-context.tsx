import { TUser } from '@/services/user';

import { createContext, ReactNode, useContext } from 'react';

export type UsersListModalsContext = {
  openCreateUserModal: () => void;
  openEditUserModal: (user: TUser) => void;
};

export const usersListModalsContext = createContext<UsersListModalsContext | null>(null);

export const useUsersListModalsContext = () => {
  const context = useContext(usersListModalsContext);

  if (!context) {
    throw new Error('no usersListmodalsContext');
  }

  return context;
};

type Props = {
  value: UsersListModalsContext;
  children: ReactNode;
};

export const UsersListModalsProvider = (props: Props) => {
  const { children, value } = props;
  return (
    <usersListModalsContext.Provider value={value}>{children}</usersListModalsContext.Provider>
  );
};
