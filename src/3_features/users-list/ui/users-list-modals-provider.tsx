import {
  UsersListModalsContext,
  usersListModalsContext,
} from '../contexts/modals-context';
import { ReactNode } from 'react';

type Props = {
  value: UsersListModalsContext;
  children: ReactNode;
};

export const UsersListModalsProvider = (props: Props) => {
  const { children, value } = props;
  return (
    <usersListModalsContext.Provider value={value}>
      {children}
    </usersListModalsContext.Provider>
  );
};
